"use client";

import { ErrorPanel } from "@/components/feedback/error-panel";

export default function AppError({ error, retry }: { error: unknown; retry: () => void }) {
  return <ErrorPanel error={error} retry={retry} where="app" home={{ href: "/app", label: "Overview" }} />;
}
