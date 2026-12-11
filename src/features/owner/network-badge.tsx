import { Badge } from "@/components/ui/badge";
import { vouchHost, VOUCH_URL, isLocalVouch } from "@/lib/vouch/config";

/** Always shows which Vouch server the app talks to, and whether real money is involved. */
export function NetworkBadge({ className }: { className?: string }) {
  if (!VOUCH_URL)
    return (
      <Badge tone="action" className={className}>
        API not configured
      </Badge>
    );
  return isLocalVouch ? (
    <Badge tone="outline" className={className} title={VOUCH_URL}>
      Local server · no money
    </Badge>
  ) : (
    <Badge tone="action" className={className} title={VOUCH_URL}>
      {vouchHost} · real USDC
    </Badge>
  );
}
