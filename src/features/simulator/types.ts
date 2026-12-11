/**
 * Deal Simulator data model.
 *
 * The UI renders only these types, so a real deal room from the backend
 * can replace the scripted scenario later (Phase 07) by producing the
 * same shapes. Nothing here performs cryptography or touches a chain.
 */

export type PartyId = "buyer" | "seller";

/** Whose eyes a view is rendered for. */
export type Perspective = "buyer" | "seller" | "compute" | "public";

export type MandateField = {
  label: string;
  value: string;
  /**
   * Private limits are shown only to their owner. Everyone else,
   * including the compute view, sees that the field exists and is sealed.
   */
  private?: boolean;
};

export type Party = {
  id: PartyId;
  role: string;
  agent: string;
  /** Generic description, never a real company. */
  descriptor: string;
  mandate: MandateField[];
};

export type EventKind = "system" | "offer" | "counter" | "compute" | "signature" | "chain" | "escrow" | "attestation";

export type DealEvent = {
  id: string;
  kind: EventKind;
  /** Who produced it. */
  from: PartyId | "vouch" | "compute" | "chain" | "oracle";
  title: string;
  detail: string;
  /** Perspectives that can read this event. Others see that it happened, sealed. */
  visibleTo: Perspective[];
  /** What a party that can't read the event sees of it (e.g. "Sealed inputs submitted"). */
  sealedAs?: string;
  /** What the public chain sees, if the event leaves any on-chain trace. */
  publicTrace?: string;
};

export type InspectKey = "buyer" | "seller" | "compute" | "confidential" | "onchain";

export type Stage = {
  id: string;
  title: string;
  /** One line for the stage rail. */
  short: string;
  narrative: string;
  /** Events this stage adds to the deal room. */
  events: DealEvent[];
  /** What each audience can see or do at this stage. */
  inspect: Record<InspectKey, string[]>;
  /** Phase of the deal, for the status read-out. */
  status: string;
};

export type DealScenario = {
  id: string;
  title: string;
  subject: string;
  parties: Record<PartyId, Party>;
  stages: Stage[];
};
