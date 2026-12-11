/**
 * Shared, product-agnostic types. Feature-specific domain types live in
 * `src/features/<feature>/types.ts`; do not define deal, mandate or
 * escrow shapes here before the backend contract confirms them.
 */

/** Async resource state for components that load data. */
export type AsyncState<T> =
  { status: "idle" } | { status: "loading" } | { status: "error"; error: Error } | { status: "success"; data: T };

/** Marks where a piece of data came from, so the UI can label it. */
export type DataSource = "sample" | "simulated" | "live";

/** ISO-8601 timestamp string as received from an API. */
export type ISODateString = string;
