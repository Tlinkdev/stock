import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { Clock, Loader2 } from "lucide-react";
import { useActivityLogs, useActivityLogsLoaded } from "@/store/activityLogStore";
import { PageLoading } from "@/components/layout/PageLoading";
import type { ActionType } from "@/types/activityLog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const Route = createFileRoute("/history")({
  head: () => ({
    meta: [
      { title: "Historique — T-Link Stock Manager" },
      { name: "description", content: "Historique des actions effectuées sur la plateforme." },
    ],
  }),
  component: HistoryPage,
  pendingComponent: PageLoading,
});

const ACTION_LABELS: Record<string, string> = {
  "product.create": "Création d'un produit",
  "product.update": "Modification d'un produit",
  "product.delete": "Suppression d'un produit",
  "product.archive": "Envoi d'un produit",
  "product.unarchive": "Annulation d'envoi d'un produit",
  "pack.create": "Création d'un pack de secours",
  "pack.update": "Modification d'un pack de secours",
  "pack.delete": "Suppression d'un pack de secours",
  "pack.add_item": "Ajout d'article à un pack",
  "pack.distribute": "Distribution depuis un pack",
  "auth.login": "Connexion",
  "auth.logout": "Déconnexion",
};

const ACTION_FILTERS: { value: string; label: string }[] = [
  { value: "all", label: "Toutes les actions" },
  { value: "product", label: "Produits" },
  { value: "pack", label: "Packs de secours" },
  { value: "auth", label: "Authentification" },
];

function HistoryPage() {
  const logs = useActivityLogs();
  const loaded = useActivityLogsLoaded();
  const [filter, setFilter] = useState("all");

  const filtered = useMemo(() => {
    if (filter === "all") return logs;
    return logs.filter((l) => l.actionType.startsWith(filter));
  }, [logs, filter]);

  if (!loaded) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="rounded-xl border border-border bg-card shadow-sm p-12 text-center">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground mx-auto" />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header>
        <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Audit</p>
        <h1 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight">Historique</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Toutes les actions effectuées sur la plateforme.
        </p>
      </header>

      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {filtered.length} action{filtered.length !== 1 ? "s" : ""}
        </p>
        <div className="w-56">
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Filtrer" />
            </SelectTrigger>
            <SelectContent>
              {ACTION_FILTERS.map((f) => (
                <SelectItem key={f.value} value={f.value}>
                  {f.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-border bg-card shadow-sm px-5 py-12 text-center text-sm text-muted-foreground">
          Aucune action enregistrée pour le moment.
        </div>
      ) : (
        <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
          <div className="divide-y divide-border">
            {filtered.map((log) => (
              <div key={log.id} className="flex items-start gap-4 px-5 py-4">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                  <Clock className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span className="text-sm font-medium">
                      {ACTION_LABELS[log.actionType] || log.actionType}
                    </span>
                    {log.entityName && (
                      <span className="text-sm text-muted-foreground">
                        — {log.entityName}
                      </span>
                    )}
                  </div>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                    <span>{log.userEmail}</span>
                    <span>
                      {new Date(log.createdAt).toLocaleDateString("fr-FR", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}