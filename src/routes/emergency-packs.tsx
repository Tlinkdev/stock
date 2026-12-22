import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Pencil, Trash2, Gift, ChevronDown, ChevronRight, PackageOpen, Loader2, UserPlus } from "lucide-react";
import { useEmergencyPacks, useEmergencyPacksLoaded, addEmergencyPack, addItemToExistingPack } from "@/store/emergencyPackStore";
import { PageLoading } from "@/components/layout/PageLoading";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { EmergencyPackForm } from "@/components/emergency-packs/EmergencyPackForm";
import { DistributeDialog } from "@/components/emergency-packs/DistributeDialog";
import { DeleteConfirmDialog } from "@/components/emergency-packs/DeleteConfirmDialog";
import type { EmergencyPack } from "@/types/emergencyPack";
import { PACK_ITEM_TYPES } from "@/types/product";
import { useProductTypes } from "@/store/productStore";

export const Route = createFileRoute("/emergency-packs")({
  head: () => ({
    meta: [
      { title: "Packs de Secours — T-Link Stock Manager" },
      { name: "description", content: "Gestion des packs de secours assignés aux commerciaux." },
    ],
  }),
  component: EmergencyPacksPage,
  pendingComponent: PageLoading,
});

function EmergencyPacksPage() {
  const packsLoaded = useEmergencyPacksLoaded();
  const packs = useEmergencyPacks();
  const productTypes = useProductTypes(PACK_ITEM_TYPES);
  const [formOpen, setFormOpen] = useState(false);
  const [editingPack, setEditingPack] = useState<EmergencyPack | undefined>(undefined);
  const [assignOpen, setAssignOpen] = useState(false);
  const [assignEmail, setAssignEmail] = useState("");
  const [assignName, setAssignName] = useState("");
  const [assigning, setAssigning] = useState(false);
  const [addingToPack, setAddingToPack] = useState<EmergencyPack | undefined>(undefined);
  const [addType, setAddType] = useState("");
  const [addSerial, setAddSerial] = useState("");
  const [addName, setAddName] = useState("");
  const [adding, setAdding] = useState(false);
  const [distributePack, setDistributePack] = useState<EmergencyPack | undefined>(undefined);
  const [deletingPack, setDeletingPack] = useState<EmergencyPack | undefined>(undefined);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (!packsLoaded) return <PageLoading />;

  const totalPacks = packs.reduce((sum, p) => sum + p.totalPacks, 0);
  const totalSalespeople = packs.length;
  const totalDistributableItems = packs.reduce(
    (sum, p) => sum + p.items.filter((it) => it.quantity > 0).length,
    0,
  );

  function openAssign() {
    setAssignEmail("");
    setAssignName("");
    setAssignOpen(true);
  }

  async function createStandardPack() {
    if (assigning) return;
    setAssigning(true);

    try {
      await addEmergencyPack({
        salespersonEmail: assignEmail,
        salespersonName: assignName,
        totalPacks: 1,
        items: [],
      });
      toast.success("Pack attribué à " + assignName);
      setAssignOpen(false);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Erreur inconnue";
      toast.error(`Erreur : ${message}`);
      console.error(err);
    } finally {
      setAssigning(false);
    }
  }

  function openAddItem(pack: EmergencyPack) {
    setAddType("");
    setAddSerial("");
    setAddName("");
    setAddingToPack(pack);
  }

  async function handleAddItem(e: React.FormEvent) {
    e.preventDefault();
    if (!addingToPack || adding) return;
    setAdding(true);
    try {
      await addItemToExistingPack(addingToPack.id, addType, addSerial, addName || undefined);
      toast.success(`${addType} ajouté au pack`);
      setAddingToPack(undefined);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Erreur inconnue";
      toast.error(`Erreur : ${message}`);
      console.error(err);
    } finally {
      setAdding(false);
    }
  }

  function openEdit(pack: EmergencyPack) {
    setEditingPack(pack);
    setFormOpen(true);
  }

  function handleFormClose() {
    setFormOpen(false);
    setEditingPack(undefined);
  }

  return (
    <div className="space-y-8">
      <header>
        <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Stocks</p>
        <h1 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight">Packs de Secours</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Gestion des packs de secours assignés aux commerciaux.
        </p>
      </header>

      {/* KPI cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border shadow-sm p-5 flex flex-col gap-1 bg-blue-50/50">
          <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Total packs
          </span>
          <span className="text-3xl font-bold tabular-nums">{totalPacks}</span>
          <span className="text-xs text-muted-foreground">
            {packs.length} commercial{ packs.length !== 1 ? "s" : ""}
          </span>
        </div>
        <div className="rounded-xl border shadow-sm p-5 flex flex-col gap-1 bg-green-50/50">
          <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Commerciaux assignés
          </span>
          <span className="text-3xl font-bold tabular-nums">{totalSalespeople}</span>
        </div>
        <div className="rounded-xl border shadow-sm p-5 flex flex-col gap-1 bg-amber-50/50">
          <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Articles disponibles
          </span>
          <span className="text-3xl font-bold tabular-nums">{totalDistributableItems}</span>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-semibold text-foreground/80">
          {packs.length} pack{packs.length !== 1 ? "s" : ""}
        </h2>
        <Button onClick={openAssign}>
            <PackageOpen className="h-4 w-4 mr-1" />
            Ajouter un pack
          </Button>
      </div>

      {/* Pack list */}
      {packs.length === 0 ? (
        <div className="rounded-xl border border-border bg-card shadow-sm px-5 py-12 text-center text-sm text-muted-foreground">
          Aucun pack de secours enregistré.
        </div>
      ) : (
        <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
          <div className="divide-y divide-border">
            {packs.map((pack) => {
              const isExpanded = expandedId === pack.id;
              const itemCount = pack.items.length;
              const distributableItems = pack.items.filter((it) => it.quantity > 0);

              return (
                <div key={pack.id}>
                  {/* Main row */}
                  <div className="flex flex-wrap items-center gap-3 px-5 py-4">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : pack.id)}
                      className="flex items-center gap-2 text-left flex-1 min-w-0"
                    >
                      {isExpanded ? (
                        <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
                      ) : (
                        <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                      )}
                      <div className="min-w-0">
                        <span className="text-sm font-medium truncate block">
                          {pack.salespersonName}
                        </span>
                        <span className="text-xs text-muted-foreground truncate block">
                          {pack.salespersonEmail}
                        </span>
                      </div>
                    </button>

                    <Badge variant="secondary" className="shrink-0">
                      {pack.totalPacks} pack{pack.totalPacks > 1 ? "s" : ""}
                    </Badge>

                    <span className="text-xs text-muted-foreground shrink-0">
                      {itemCount} article{itemCount > 1 ? "s" : ""}
                    </span>

                    <div className="flex items-center gap-1 shrink-0">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        title="Distribuer"
                        onClick={() => setDistributePack(pack)}
                        disabled={distributableItems.length === 0}
                      >
                        <Gift className="h-4 w-4 text-emerald-600" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        title="Modifier"
                        onClick={() => openEdit(pack)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        title="Supprimer"
                        onClick={() => setDeletingPack(pack)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </div>

                  {/* Expanded items */}
                  {isExpanded && (
                    <div className="border-t border-border bg-muted/20 px-5 py-4 space-y-4">
                      {/* Items list */}
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                            Articles
                          </h4>
                          <Button variant="outline" size="sm" onClick={() => openAddItem(pack)}>
                            <PackageOpen className="h-3.5 w-3.5 mr-1" />
                            Ajouter un article
                          </Button>
                        </div>
                        {pack.items.length === 0 ? (
                          <p className="text-xs text-muted-foreground">Aucun article.</p>
                        ) : (
                          <div className="space-y-1.5">
                            {pack.items.map((item) => (
                              <div
                                key={item.id}
                                className="flex items-center justify-between rounded-lg border border-border bg-card px-3 py-2 text-sm"
                              >
                                <div className="flex items-center gap-2 min-w-0">
                                  <PackageOpen className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                                  <span className="font-medium truncate">
                                    {item.productName || item.productType}
                                  </span>
                                  <span className="text-xs text-muted-foreground shrink-0">
                                    {item.productType}
                                  </span>
                                  <span className="text-xs text-muted-foreground shrink-0 font-mono">
                                    S/N: {item.productSerialNumber}
                                  </span>
                                </div>
                                <Badge
                                  variant={item.quantity > 0 ? "secondary" : "outline"}
                                  className="shrink-0 ml-2"
                                >
                                  x{item.quantity}
                                </Badge>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Dialogs */}
      {formOpen && <EmergencyPackForm open={formOpen} onClose={handleFormClose} pack={editingPack} />}

      {/* Assign dialog */}
      <Dialog open={assignOpen} onOpenChange={(o) => !o && setAssignOpen(false)}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <UserPlus className="h-5 w-5 text-secondary" />
              Attribuer le pack standard
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={(e) => { e.preventDefault(); createStandardPack(); }} className="space-y-4">
            <p className="text-xs text-muted-foreground">
              Le pack sera créé vide. Vous pourrez ajouter des articles ensuite.
            </p>
            <div className="space-y-1.5">
              <Label className="text-sm">Email du commercial <span className="text-destructive">*</span></Label>
              <Input
                type="email"
                value={assignEmail}
                onChange={(e) => setAssignEmail(e.target.value)}
                placeholder="commercial@exemple.com"
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm">Nom du commercial <span className="text-destructive">*</span></Label>
              <Input
                value={assignName}
                onChange={(e) => setAssignName(e.target.value)}
                placeholder="Jean Dupont"
                required
              />
            </div>
            <DialogFooter className="pt-2">
              <Button type="button" variant="outline" onClick={() => setAssignOpen(false)}>
                Annuler
              </Button>
              <Button type="submit" disabled={assigning}>
                {assigning && <Loader2 className="h-4 w-4 animate-spin mr-1" />}
                Créer le pack
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Add item dialog */}
      <Dialog open={!!addingToPack} onOpenChange={(o) => !o && setAddingToPack(undefined)}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <PackageOpen className="h-5 w-5 text-secondary" />
              Ajouter un article
              {addingToPack && (
                <span className="text-sm font-normal text-muted-foreground">
                  — {addingToPack.salespersonName}
                </span>
              )}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleAddItem} className="space-y-4">
            <div className="space-y-1.5">
              <Label className="text-sm">Type <span className="text-destructive">*</span></Label>
              <Select value={addType} onValueChange={setAddType} required>
                <SelectTrigger>
                  <SelectValue placeholder="Type de produit" />
                </SelectTrigger>
                <SelectContent>
                  {productTypes.map((t) => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm">Numéro de série <span className="text-destructive">*</span></Label>
              <Input
                value={addSerial}
                onChange={(e) => setAddSerial(e.target.value)}
                placeholder="S/N-XXXXX"
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm">Nom du produit</Label>
              <Input
                value={addName}
                onChange={(e) => setAddName(e.target.value)}
                placeholder="Nom (optionnel)"
              />
            </div>
            <DialogFooter className="pt-2">
              <Button type="button" variant="outline" onClick={() => setAddingToPack(undefined)}>
                Annuler
              </Button>
              <Button type="submit" disabled={adding}>
                {adding && <Loader2 className="h-4 w-4 animate-spin mr-1" />}
                Ajouter
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {distributePack && (
        <DistributeDialog
          open={!!distributePack}
          onClose={() => setDistributePack(undefined)}
          packId={distributePack.id}
          items={distributePack.items}
        />
      )}
      {deletingPack && (
        <DeleteConfirmDialog
          open={!!deletingPack}
          onClose={() => setDeletingPack(undefined)}
          packId={deletingPack.id}
          salespersonName={deletingPack.salespersonName}
        />
      )}
    </div>
  );
}