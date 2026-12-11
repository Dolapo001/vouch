"use client";

import { useMutation } from "@tanstack/react-query";

import { useToast } from "@/components/ui/toast";
import type { Owner } from "@/features/owner/owner-context";
import { saved } from "@/features/owner/saved";
import { accord } from "@/lib/accord/api";
import { describeAccordError } from "@/lib/accord/client";
import { shortKey } from "@/lib/format";

import { toMandateInput, type MandateFormValues } from "./schemas";

/** A wallet's "user rejected" error reads badly; say it plainly. */
export function describeSigningError(e: unknown) {
  const msg = e instanceof Error ? `${e.name} ${e.message}` : "";
  if (/reject|denied|cancel/i.test(msg)) return "Signing was cancelled in the wallet. Nothing was sent.";
  return describeAccordError(e);
}

/** Register (or re-register) and revoke. Saved locally only after Accord confirms. */
export function useAgentActions(owner: Owner) {
  const { toast } = useToast();

  const register = useMutation({
    mutationFn: async ({ values, replacing }: { values: MandateFormValues; replacing: boolean }) => {
      const res = await accord.registerAgent(
        owner.publicKey,
        values.agent,
        toMandateInput(values, Date.now()),
        owner.sign,
      );
      return { ...res, replacing };
    },
    onSuccess: ({ agent, mandate, replacing }) => {
      saved.upsertAgent(owner.publicKey, { agent, mandate }, Date.now());
      toast({
        title: replacing ? `New limits signed for ${shortKey(agent)}` : `Agent ${shortKey(agent)} registered`,
        description: "Accord accepted the mandate.",
        tone: "success",
      });
    },
    onError: (e) => toast({ title: "Mandate not accepted", description: describeSigningError(e), tone: "error" }),
  });

  const revoke = useMutation({
    mutationFn: (agent: string) => accord.revokeAgent(agent, owner.sign),
    onSuccess: (_r, agent) => {
      saved.markRevoked(owner.publicKey, agent, Date.now());
      toast({ title: `Agent ${shortKey(agent)} revoked`, description: "Accord confirmed it.", tone: "success" });
    },
    onError: (e) => toast({ title: "Not revoked", description: describeSigningError(e), tone: "error" }),
  });

  return { register, revoke };
}
