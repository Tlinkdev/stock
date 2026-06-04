import { createFileRoute } from "@tanstack/react-router";
import { Settings as SettingsIcon } from "lucide-react";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings — T-Link Stock Manager" },
      { name: "description", content: "Configure your T-Link Stock Manager workspace." },
    ],
  }),
  component: SettingsPage,
});

function SettingsPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Workspace</p>
        <h1 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Workspace preferences and integrations.
        </p>
      </header>

      <div className="rounded-xl border border-border bg-card shadow-sm p-8 text-center">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full brand-gradient text-white">
          <SettingsIcon className="h-5 w-5" />
        </span>
        <h2 className="mt-4 text-lg font-semibold">Settings coming soon</h2>
        <p className="mt-1 text-sm text-muted-foreground max-w-md mx-auto">
          User management, notification preferences and backend integrations will appear here.
        </p>
      </div>
    </div>
  );
}
