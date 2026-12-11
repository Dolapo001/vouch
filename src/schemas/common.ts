import { z } from "zod";

/**
 * Shared Zod building blocks. Feature schemas live in
 * `src/features/<feature>/schemas.ts` and compose these.
 */

export const isoDate = z.iso.datetime({ offset: true });

/** Non-empty trimmed string. */
export const requiredText = (label: string) => z.string().trim().min(1, `${label} is required.`);
