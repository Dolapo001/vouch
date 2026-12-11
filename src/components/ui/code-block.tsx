"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { cn } from "@/lib/utils";

export type CodeLanguage = "ts" | "json" | "bash" | "text";

type Token = { text: string; kind?: "comment" | "string" | "keyword" | "number" | "punct" | "prompt" };

const KEYWORDS = new Set(
  "import from export const let var function return await async new if else for of in try catch throw class extends type interface as true false null undefined typeof".split(
    " ",
  ),
);

/**
 * Small, dependency-free highlighter for the few languages the docs use.
 * It colours comments, strings, keywords and numbers; it doesn't parse.
 */
function tokenize(code: string, lang: CodeLanguage): Token[] {
  if (lang === "text") return [{ text: code }];
  const rules: [RegExp, Token["kind"]][] =
    lang === "bash"
      ? [
          [/^#[^\n]*/, "comment"],
          [/^\$ /, "prompt"],
          [/^"(?:\\.|[^"\\])*"|^'[^']*'/, "string"],
          [/^--?[\w-]+/, "keyword"],
        ]
      : [
          [/^\/\/[^\n]*|^\/\*[\s\S]*?\*\//, "comment"],
          [/^"(?:\\.|[^"\\])*"|^'(?:\\.|[^'\\])*'|^`(?:\\.|[^`\\])*`/, "string"],
          [/^\b\d[\d_.]*\b/, "number"],
          [/^[A-Za-z_$][\w$]*/, undefined],
          [/^[{}()[\];,.:=<>!?+\-*/&|]/, "punct"],
        ];

  const out: Token[] = [];
  let rest = code;
  while (rest.length) {
    let matched = false;
    for (const [re, kind] of rules) {
      const m = re.exec(rest);
      if (!m) continue;
      const text = m[0];
      const k = kind ?? (lang !== "json" && KEYWORDS.has(text) ? "keyword" : undefined);
      out.push({
        text,
        kind: lang === "json" && kind === "string" && /^\s*:/.test(rest.slice(text.length)) ? "keyword" : k,
      });
      rest = rest.slice(text.length);
      matched = true;
      break;
    }
    if (!matched) {
      const last = out[out.length - 1];
      if (last && !last.kind) last.text += rest[0];
      else out.push({ text: rest[0] });
      rest = rest.slice(1);
    }
  }
  return out;
}

const tokenClass: Record<NonNullable<Token["kind"]>, string> = {
  comment: "text-warm-white/55 italic",
  string: "text-sand",
  keyword: "text-peach",
  number: "text-peach",
  punct: "text-warm-white/70",
  prompt: "text-warm-white/45 select-none",
};

/**
 * Code with a copy button. Dark graphite surface, brand-palette syntax
 * colours. The copy button announces the result to screen readers.
 */
export function CodeBlock({
  code,
  language = "ts",
  title,
  className,
}: {
  code: string;
  language?: CodeLanguage;
  /** File name or short label shown above the code. */
  title?: string;
  className?: string;
}) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const tokens = useMemo(() => tokenize(code.replace(/\n$/, ""), language), [code, language]);

  useEffect(() => {
    if (state === "idle") return;
    const t = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(t);
  }, [state]);

  const copy = async () => {
    try {
      // The "$ " prompt is display-only, so it's not copied.
      await navigator.clipboard.writeText(language === "bash" ? code.replace(/^\$ /gm, "") : code);
      setState("copied");
    } catch {
      setState("failed");
    }
  };

  return (
    <figure className={cn("overflow-hidden rounded-md border border-graphite bg-inverse text-ink-inverse", className)}>
      <figcaption className="flex items-center justify-between gap-3 border-b border-warm-white/10 py-1.5 pr-1.5 pl-4">
        <span className="truncate font-mono text-xs text-warm-white/70">{title ?? language}</span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex h-7 items-center gap-1.5 rounded-sm px-2 text-xs text-warm-white/80 transition-colors hover:bg-warm-white/10 hover:text-warm-white focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-peach"
        >
          {state === "copied" ? <Check className="size-3.5" aria-hidden /> : <Copy className="size-3.5" aria-hidden />}
          {state === "copied" ? "Copied" : state === "failed" ? "Couldn't copy" : "Copy"}
          <span className="sr-only"> code{title ? ` from ${title}` : ""}</span>
        </button>
        <span aria-live="polite" className="sr-only">
          {state === "copied" ? "Copied to clipboard" : state === "failed" ? "Couldn't copy to clipboard" : ""}
        </span>
      </figcaption>
      <pre
        tabIndex={0}
        className="overflow-x-auto p-4 font-mono text-[0.8125rem] leading-relaxed focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-peach"
      >
        <code>
          {tokens.map((t, i) => (
            <span key={i} className={t.kind ? tokenClass[t.kind] : undefined}>
              {t.text}
            </span>
          ))}
        </code>
      </pre>
    </figure>
  );
}
