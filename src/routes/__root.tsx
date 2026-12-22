import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  useNavigate,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { Toaster } from "@/components/ui/sonner";
import { TopNav } from "@/components/layout/TopNav";
import { NotFoundPage } from "@/components/layout/NotFoundPage";
import { useSession } from "@/store/authStore";
import { Loader2 } from "lucide-react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return <NotFoundPage />;
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error("ROOT ERROR:", error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
    // Log to server too for debugging
    fetch(
      "/__error_log?msg=" +
        encodeURIComponent(error instanceof Error ? error.message : String(error)),
    ).catch(() => {});
  }, [error]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "T-Link Stock Manager" },
      { name: "description", content: "Inventory management for T-Link Network Operateur." },
      { name: "author", content: "T-Link Network Operateur" },
      { property: "og:title", content: "T-Link Stock Manager" },
      { property: "og:description", content: "Inventory management for T-Link Network Operateur." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const { user, loading } = useSession();
  const router = useRouter();
  const navigate = useNavigate();

  useEffect(() => {
    if (loading) return;
    const path = router.state.location.pathname;
    if (!user && path !== "/login" && path !== "/register") {
      navigate({ to: "/login" });
    }
  }, [loading, user]);

  if (loading) {
    return (
      <QueryClientProvider client={queryClient}>
        <div className="flex min-h-screen items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
        <Toaster richColors position="top-right" />
      </QueryClientProvider>
    );
  }

  const path = router.state.location.pathname;
  const isAuthPage = path === "/login" || path === "/register";

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-background text-foreground">
        {!isAuthPage && user && <TopNav />}
        <main
          className={
            !isAuthPage && user
              ? "mx-auto max-w-7xl px-4 sm:px-6 py-6 sm:py-8"
              : ""
          }
        >
          <Outlet />
        </main>
      </div>
      <Toaster richColors position="top-right" />
    </QueryClientProvider>
  );
}
