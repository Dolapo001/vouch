import type { Metadata } from "next";

import { DesignSystemShowcase } from "@/features/design-system/showcase";

export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false, follow: false },
};

/** Internal reference page for tokens and components. Not linked from primary nav. */
export default function DesignSystemPage() {
  return <DesignSystemShowcase />;
}
