import { SearchX } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

/** A record that doesn't exist in the selected organisation. */
export function NotFoundState({ what, backHref, backLabel }: { what: string; backHref: string; backLabel: string }) {
  return (
    <EmptyState
      variant="page"
      icon={<SearchX />}
      title={`${what} not found`}
      description="It may belong to another organisation, or the link may be wrong. If you switched organisation, switch back to see it."
      action={
        <Button asChild variant="outline">
          <Link href={backHref}>{backLabel}</Link>
        </Button>
      }
    />
  );
}
