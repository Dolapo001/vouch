"use client";

import { createContext, useContext, useId, type ComponentPropsWithRef, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Field: label + control + hint + error, wired for screen readers.     */
/*                                                                      */
/*   <Field label="Budget" hint="Upper limit" error={errors.budget}>    */
/*     <Input />                                                        */
/*   </Field>                                                           */
/*                                                                      */
/* Child controls pick up id / aria-describedby / aria-invalid from     */
/* context, so they work with React Hook Form's `register` as well.     */
/* ------------------------------------------------------------------ */

type FieldContextValue = {
  id: string;
  describedBy?: string;
  invalid: boolean;
  required: boolean;
};

const FieldContext = createContext<FieldContextValue | null>(null);

export function useField() {
  return useContext(FieldContext);
}

type FieldProps = {
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  /** Visually hide the label (still read by screen readers). */
  hideLabel?: boolean;
  className?: string;
  children: ReactNode;
};

export function Field({ label, hint, error, required = false, hideLabel, className, children }: FieldProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <FieldContext.Provider value={{ id, describedBy, invalid: Boolean(error), required }}>
      <div className={cn("flex flex-col gap-1.5", className)}>
        <label htmlFor={id} className={cn("text-sm font-medium text-ink", hideLabel && "sr-only")}>
          {label}
          {required && (
            <span aria-hidden className="ml-0.5 text-action">
              *
            </span>
          )}
        </label>
        {children}
        {hint && !error && (
          <p id={hintId} className="text-xs text-ink-muted">
            {hint}
          </p>
        )}
        {error && (
          <p id={errorId} role="alert" className="flex items-center gap-1.5 text-xs font-medium text-action">
            {error}
          </p>
        )}
      </div>
    </FieldContext.Provider>
  );
}

/* Shared control chrome so inputs, selects and textareas match. */
export const controlClasses = cn(
  "w-full rounded-md border border-line-strong bg-surface px-3 text-sm text-ink",
  "placeholder:text-ink-subtle",
  "transition-[border-color,box-shadow] duration-(--duration-fast)",
  "hover:border-ink-subtle",
  "focus-visible:border-ink focus-visible:shadow-[0_0_0_3px_color-mix(in_oklab,var(--color-peach)_55%,transparent)] focus-visible:outline-none",
  "disabled:cursor-not-allowed disabled:bg-subtle disabled:opacity-60",
  "aria-invalid:border-action aria-invalid:focus-visible:shadow-[0_0_0_3px_color-mix(in_oklab,var(--color-terracotta)_25%,transparent)]",
);

export function Input({ className, id, ...props }: ComponentPropsWithRef<"input">) {
  const field = useField();
  return (
    <input
      id={id ?? field?.id}
      aria-describedby={props["aria-describedby"] ?? field?.describedBy}
      aria-invalid={props["aria-invalid"] ?? (field?.invalid || undefined)}
      required={props.required ?? field?.required}
      className={cn(controlClasses, "h-10", className)}
      {...props}
    />
  );
}

export function Textarea({ className, id, ...props }: ComponentPropsWithRef<"textarea">) {
  const field = useField();
  return (
    <textarea
      id={id ?? field?.id}
      aria-describedby={props["aria-describedby"] ?? field?.describedBy}
      aria-invalid={props["aria-invalid"] ?? (field?.invalid || undefined)}
      required={props.required ?? field?.required}
      className={cn(controlClasses, "min-h-24 py-2.5 leading-relaxed", className)}
      {...props}
    />
  );
}
