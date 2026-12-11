"use client";

import { useEffect } from "react";

import { reportError } from "@/lib/report-error";

/**
 * Last resort, when the root layout itself fails. It replaces the whole
 * document, so it can't rely on fonts, providers or Tailwind: inline
 * styles in the brand palette only.
 */
export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    reportError(error, "root");
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100dvh",
          display: "grid",
          placeItems: "center",
          background: "#FAF7F2",
          color: "#292C30",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <main style={{ maxWidth: 420, padding: 24, textAlign: "center" }}>
          <h1 style={{ fontSize: 20, margin: "0 0 8px" }}>Vouch couldn&apos;t load</h1>
          <p style={{ margin: "0 0 20px", lineHeight: 1.5 }}>Nothing was sent or signed. Try again in a moment.</p>
          <button
            type="button"
            onClick={retry}
            style={{
              background: "#C45C43",
              color: "#FAF7F2",
              border: 0,
              borderRadius: 6,
              padding: "10px 18px",
              fontSize: 14,
              cursor: "pointer",
            }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
