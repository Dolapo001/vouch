import { AppSidebar } from "@/components/layout/app-sidebar";
import { AppTopbar } from "@/components/layout/app-topbar";
import { AppProviders } from "@/features/owner/providers";

/**
 * The owner console: precise, calm, operational. The owner is whoever
 * connects a wallet; there's no separate sign-in.
 */
export default function AppLayout({ children }: LayoutProps<"/app">) {
  return (
    <AppProviders>
      <div className="relative isolate min-h-dvh">
        {/* Soft light behind the console, so its glass has depth to show. */}
        <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-app-wash" />
        <AppSidebar />
        <div className="flex min-h-dvh flex-col lg:pl-(--spacing-sidebar)">
          <AppTopbar />
          <main id="main" className="flex-1 px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
            <div className="mx-auto w-full max-w-7xl">{children}</div>
          </main>
        </div>
      </div>
    </AppProviders>
  );
}
