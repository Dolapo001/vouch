"use client";

import { ErrorPanel } from "@/components/feedback/error-panel";

export default function MarketingError({ error, retry }: { error: unknown; retry: () => void }) {
  return (
    <div className="container-content py-24">
      <ErrorPanel error={error} retry={retry} where="marketing" home={{ href: "/", label: "Home" }} />
    </div>
  );
}
