import { useState } from "react";
import { toast } from "sonner";
import { Loader2, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { addEmergencyPack, editEmergencyPack } from "@/store/emergencyPackStore";
import type { EmergencyPack } from "@/types/emergencyPack";
import { useProducts } from "@/store/productStore";

const PRODUCT_TYPES = [
  "Poste fixe",
  "DECT",
  "Mikrotik 4G",
  "Routeur fibre",
  "Switch",
  "SIM/4G",
  "Cordon",
  "Accessoire",
  "Autre",
] as const;

interface PackItemEntry {
  key: string;
  productType: string;
  productSerialNumber: string;
  productName: string;
  quantity: number;
}

interface Props {
  open: boolean;
  onClose: () => void;
  pack?: EmergencyPack;
}

export function EmergencyPackForm({ open, onClose, pack }: Props) {
  const products = useProducts();
  const [email, setEmail] = useState(pack?.salespersonEmail ?? "");
  const [name, setName] = useState(pack?.salespersonName ?? "");
  const [totalPacks, setTotalPacks] = useState(String(pack?.totalPacks ?? 1));
  const [notes, setNotes] = useState(pack?.notes ?? "");
  const [items, setItems] = useState<PackItemEntry[]>(() => {
    if (pack) {
      return pack.items.map((it) => ({
        key: it.id,
        productType: it.productType,
        productSerialNumber: it.productSerialNumber,
        productName: it.productName ?? "",
        quantity: it.quantity,
      }));
    }
    return [
      {
        key: "new-1",
        productType: "",
        productSerialNumber: "",
        productName: "",
        quantity: 1,
      },
    ];
  });
  const [submitting, setSubmitting] = useState(false);

  function addItem() {
    setItems((prev) => [
      ...prev,
      {
        key: `new-${Date.now()}`,
        productType: "",
        productSerialNumber: "",
        productName: "",
        quantity: 1,
      },
    ]);
  }

  function removeItem(key: string) {
    setItems((prev) => prev.filter((it) => it.key !== key));
  }

  function updateItem(key: string, field: keyof PackItemEntry, value: string | number) {
    setItems((prev) =>
      prev.map((it) => (it.key === key ? { ...it, [field]: value } : it)),
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) {
      toast.error("L'email du commercial est obligatoire");
      return;
    }
    if (!name) {
      toast.error("Le nom du commercial est obligatoire");
      return;
    }
    const validItems = items.filter(
      (it) => it.productType && it.productSerialNumber && it.quantity > 0,
    );
    if (validItems.length === 0) {
      toast.error("Ajoutez au moins un article valide");
      return;
    }

    setSubmitting(true);
    try {
      if (pack) {
        await editEmergencyPack(pack.id, {
          salespersonEmail: email,
          salespersonName: name,
          totalPacks: Number(totalPacks),
          notes: notes || undefined,
        });
        toast.success("Pack mis à jour");
      } else {
        await addEmergencyPack({
          salespersonEmail: email,
          salespersonName: name,
          totalPacks: Number(totalPacks),
          notes: notes || undefined,
          items: validItems.map((it) => ({
            productType: it.productType,
            productSerialNumber: it.productSerialNumber,
            productName: it.productName || undefined,
            quantity: it.quantity,
          })),
        });
        toast.success("Pack de secours créé");
      }
      onClose();
    } catch (err) {
      toast.error(pack ? "Erreur lors de la mise à jour" : "Erreur lors de la création");
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{pack ? "Modifier le pack" : "Nouveau pack de secours"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Salesperson info */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label className="text-sm">
                Email commercial <span className="text-destructive">*</span>
              </Label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="commercial@exemple.com"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm">
                Nom commercial <span className="text-destructive">*</span>
              </Label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jean Dupont"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label className="text-sm">Nombre de packs</Label>
              <Input
                type="number"
                min={1}
                value={totalPacks}
                onChange={(e) => setTotalPacks(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label className="text-sm">Notes</Label>
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Notes optionnelles..."
              rows={2}
            />
          </div>

          {/* Pack items */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-semibold">
                Articles du pack <span className="text-destructive">*</span>
              </Label>
              <div className="flex gap-2">
                {!pack && (
                  <Button type="button" variant="outline" size="sm" onClick={addItem}>
                    <Plus className="h-3.5 w-3.5 mr-1" />
                    Ajouter
                  </Button>
                )}
              </div>
            </div>

            {pack ? (
              // Read-only items display when editing
              <div className="space-y-2">
                {pack.items.map((it) => (
                  <div
                    key={it.id}
                    className="rounded-lg border border-border bg-muted/30 p-3 text-sm"
                  >
                    <div className="font-medium">{it.productName || it.productType}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {it.productType} — S/N: {it.productSerialNumber} — Qty: {it.quantity}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              items.map((item, idx) => (
                <div
                  key={item.key}
                  className="rounded-lg border border-border bg-muted/20 p-3 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-muted-foreground">
                      Article #{idx + 1}
                    </span>
                    {items.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        className="text-destructive hover:text-destructive/80"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>

                  <div className="grid gap-2 sm:grid-cols-2">
                    <div className="space-y-1">
                      <Label className="text-xs">Type</Label>
                      <Select
                        value={item.productType}
                        onValueChange={(v) => updateItem(item.key, "productType", v)}
                      >
                        <SelectTrigger className="h-8 text-xs">
                          <SelectValue placeholder="Type" />
                        </SelectTrigger>
                        <SelectContent>
                          {PRODUCT_TYPES.map((t) => (
                            <SelectItem key={t} value={t} className="text-xs">
                              {t}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-1">
                      <Label className="text-xs">S/N</Label>
                      <Input
                        className="h-8 text-xs"
                        value={item.productSerialNumber}
                        onChange={(e) =>
                          updateItem(item.key, "productSerialNumber", e.target.value)
                        }
                        placeholder="Numéro de série"
                        list="serial-numbers"
                      />
                      <datalist id="serial-numbers">
                        {products.map((p) => (
                          <option key={p.id} value={p.serialNumber} />
                        ))}
                      </datalist>
                    </div>
                  </div>

                  <div className="grid gap-2 sm:grid-cols-2">
                    <div className="space-y-1">
                      <Label className="text-xs">Nom produit</Label>
                      <Input
                        className="h-8 text-xs"
                        value={item.productName}
                        onChange={(e) => updateItem(item.key, "productName", e.target.value)}
                        placeholder="Nom (optionnel)"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-xs">Quantité</Label>
                      <Input
                        className="h-8 text-xs"
                        type="number"
                        min={1}
                        value={item.quantity}
                        onChange={(e) =>
                          updateItem(item.key, "quantity", Number(e.target.value))
                        }
                      />
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Annuler
            </Button>
            <Button type="submit" disabled={submitting}>
              {submitting && <Loader2 className="h-4 w-4 animate-spin mr-1" />}
              {pack ? "Enregistrer" : "Créer le pack"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}