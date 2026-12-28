import { Badge } from "@/components/ui/badge";
import { VOUCH_URL, isLocalVouch } from "@/lib/vouch/config";

/** Always shows whether real money is involved. The hosted server's address isn't displayed. */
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
    <Badge tone="action" className={className}>
      Vouch API · real USDC
    </Badge>
  );
}
