import { Badge } from "@/components/ui/badge";
import { accordHost, ACCORD_URL, isLocalAccord } from "@/lib/accord/config";

/** Always shows which Accord server the app talks to, and whether real money is involved. */
export function NetworkBadge({ className }: { className?: string }) {
  if (!ACCORD_URL)
    return (
      <Badge tone="action" className={className}>
        API not configured
      </Badge>
    );
  return isLocalAccord ? (
    <Badge tone="outline" className={className} title={ACCORD_URL}>
      Local server · no money
    </Badge>
  ) : (
    <Badge tone="action" className={className} title={ACCORD_URL}>
      {accordHost} · real USDC
    </Badge>
  );
}
