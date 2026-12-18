import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { ArrowUpFromLine, Plus, Trash2 } from "lucide-react";
import { OPERATORS, type Operator } from "@/types/simCard";
import { useSimCards, useSimCardsLoaded, addSimCard, removeSimCard } from "@/store/simCardStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PageLoading } from "@/components/layout/PageLoading";

export const Route = createFileRoute("/sim-cards")({
  head: () => ({
    meta: [
      { title: "Cartes SIM — T-Link Stock Manager" },
      { name: "description", content: "Gestion des cartes SIM Orange, SFR et Bouygues." },
    ],
  }),
  component: SimCardsPage,
  pendingComponent: PageLoading,
});

const operatorColors: Record<Operator, string> = {
  Orange: "bg-orange-100 text-orange-700 border-orange-300",
  SFR: "bg-red-100 text-red-700 border-red-300",
  Bouygues: "bg-blue-100 text-blue-700 border-blue-300",
};

function SimCardsPage() {
  const simsLoaded = useSimCardsLoaded();
  const sims = useSimCards();
  const [operator, setOperator] = useState("");
  const [quantity, setQuantity] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sendOperator, setSendOperator] = useState("");
  const [sendQuantity, setSendQuantity] = useState("");
  const [sending, setSending] = useState(false);

  async function handleSendSubmit(e: FormEvent) {
    e.preventDefault();
    if (!sendOperator) {
      toast.error("L'opérateur est obligatoire");
      return;
    }
    const qty = Number(sendQuantity);
    if (!qty || qty <= 0) {
      toast.error("La quantité doit être supérieure à 0");
      return;
    }
    setSending(true);
    try {
      await addSimCard({
        operator: sendOperator as Operator,
        quantity: -qty,
      });
      toast.success(`${qty} carte${qty > 1 ? "s" : ""} SIM ${sendOperator} envoyée${qty > 1 ? "s" : ""}`);
      setSendOperator("");
      setSendQuantity("");
    } catch (err) {
      toast.error("Erreur lors de l'envoi");
      console.error(err);
    } finally {
      setSending(false);
    }
  }

  if (!simsLoaded) return <PageLoading />;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!operator) {
      toast.error("L'opérateur est obligatoire");
      return;
    }
    const qty = quantity === "" ? 0 : Number(quantity);
    setSubmitting(true);
    try {
      await addSimCard({
        operator: operator as Operator,
        quantity: qty,
      });
      toast.success("Carte SIM ajoutée");
      setOperator("");
      setQuantity("");
    } catch (err) {
      toast.error("Erreur lors de l'ajout");
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id: string, operator: string) {
    try {
      await removeSimCard(id);
      toast.success(`${operator} supprimé`);
    } catch (err) {
      toast.error("Erreur lors de la suppression");
      console.error(err);
    }
  }

  return (
    <div className="space-y-8">
      <header>
        <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Téléphonie</p>
        <h1 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight">Cartes SIM</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Gestion des cartes SIM Orange, SFR et Bouygues.
        </p>
      </header>

      {/* KPI par opérateur */}
      <div className="grid gap-4 sm:grid-cols-3">
        {OPERATORS.map((op) => {
          const total = sims
            .filter((s) => s.operator === op)
            .reduce((sum, s) => sum + s.quantity, 0);
          return (
            <div
              key={op}
              className={`rounded-xl border shadow-sm p-5 flex flex-col gap-1 ${operatorColors[op].split(" ").slice(0, 2).join(" ")}`}
            >
              <span className="text-xs font-medium uppercase tracking-wide">{op}</span>
              <span className="text-3xl font-bold tabular-nums">{total}</span>
              <span className="text-xs text-muted-foreground">
                {sims.filter((s) => s.operator === op).length} entrée{sims.filter((s) => s.operator === op).length !== 1 ? "s" : ""}
              </span>
            </div>
          );
        })}
      </div>

      {/* Formulaire d'ajout */}
      <form onSubmit={handleSubmit} className="rounded-xl border border-border bg-card shadow-sm p-5 space-y-4">
        <h2 className="text-sm font-semibold text-foreground/80">Ajouter une carte SIM</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label className="text-sm">Opérateur <span className="text-destructive">*</span></Label>
            <Select value={operator} onValueChange={setOperator}>
              <SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger>
              <SelectContent>
                {OPERATORS.map((o) => (
                  <SelectItem key={o} value={o}>{o}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-sm">Quantité</Label>
            <Input
              type="number"
              min={0}
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="0"
            />
          </div>
        </div>
        <div className="flex justify-end">
          <Button type="submit" disabled={submitting}>
            <Plus className="h-4 w-4" />
            Ajouter
          </Button>
        </div>
      </form>

      {/* Formulaire d'envoi */}
      <form onSubmit={handleSendSubmit} className="rounded-xl border border-destructive/30 bg-card shadow-sm p-5 space-y-4">
        <h2 className="text-sm font-semibold text-destructive/80">Envoyer des cartes SIM</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label className="text-sm">Opérateur <span className="text-destructive">*</span></Label>
            <Select value={sendOperator} onValueChange={setSendOperator}>
              <SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger>
              <SelectContent>
                {OPERATORS.map((o) => (
                  <SelectItem key={o} value={o}>{o}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-sm">Quantité à envoyer</Label>
            <Input
              type="number"
              min={1}
              value={sendQuantity}
              onChange={(e) => setSendQuantity(e.target.value)}
              placeholder="1"
            />
          </div>
        </div>
        <div className="flex justify-end">
          <Button type="submit" variant="destructive" disabled={sending}>
            <ArrowUpFromLine className="h-4 w-4" />
            Envoyer
          </Button>
        </div>
      </form>

      {/* Liste des SIM */}
      <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
        <div className="px-5 py-3 border-b border-border">
          <h2 className="text-sm font-semibold">
            {sims.length} carte{sims.length !== 1 ? "s" : ""} SIM
          </h2>
        </div>
        {sims.length === 0 ? (
          <div className="px-5 py-12 text-center text-sm text-muted-foreground">
            Aucune carte SIM enregistrée.
          </div>
        ) : (
          <div className="divide-y divide-border">
            {sims.map((s) => (
              <div key={s.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                <div className="flex items-center gap-3">
                  <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${operatorColors[s.operator as Operator]}`}>
                    {s.operator}
                  </span>
                  {s.quantity < 0 ? (
                    <span className="text-sm text-destructive">
                      Quantité : <span className="font-semibold tabular-nums">{Math.abs(s.quantity)}</span>
                      <span className="ml-1.5 inline-flex items-center rounded-full border border-destructive/30 bg-destructive/10 px-2 py-0.5 text-[10px] font-medium text-destructive uppercase">Envoyé</span>
                    </span>
                  ) : (
                    <span className="text-sm text-foreground">
                      Quantité : <span className="font-semibold tabular-nums">{s.quantity}</span>
                    </span>
                  )}
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-destructive shrink-0"
                  onClick={() => handleDelete(s.id, s.operator)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}