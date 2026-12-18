import { createFileRoute } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";

export const Route = createFileRoute("/loading")({
  head: () => ({
    meta: [
      { title: "Chargement — T-Link Stock Manager" },
    ],
  }),
  component: LoadingPage,
});

function LoadingPage() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="text-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground mx-auto" />
        <p className="mt-3 text-sm text-muted-foreground">Chargement…</p>
      </div>
    </div>
  );
}