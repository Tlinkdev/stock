import { useState } from "react";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
import { distributeProductFromPack } from "@/store/emergencyPackStore";
import type { EmergencyPackItem } from "@/types/emergencyPack";

interface Props {
  open: boolean;
  onClose: () => void;
  packId: string;
  items: EmergencyPackItem[];
}

export function DistributeDialog({ open, onClose, packId, items }: Props) {
  const availableItems = items.filter((it) => it.quantity > 0);
  const [selectedItemId, setSelectedItemId] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [submitting, setSubmitting] = useState(false);

  const selectedItem = items.find((it) => it.id === selectedItemId);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedItemId) {
      toast.error("Sélectionnez un article à distribuer");
      return;
    }
    const qty = Number(quantity);
    if (!qty || qty <= 0) {
      toast.error("Quantité invalide");
      return;
    }
    if (selectedItem && qty > selectedItem.quantity) {
      toast.error(
        `Quantité insuffisante. Disponible: ${selectedItem.quantity}`,
      );
      return;
    }

    setSubmitting(true);
    try {
      await distributeProductFromPack(packId, selectedItemId, qty);
      toast.success(`${qty} produit${qty > 1 ? "s" : ""} distribué${qty > 1 ? "s" : ""}`);
      onClose();
    } catch (err) {
      toast.error("Erreur lors de la distribution");
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Distribuer un produit</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label className="text-sm">
              Article <span className="text-destructive">*</span>
            </Label>
            <Select value={selectedItemId} onValueChange={setSelectedItemId}>
              <SelectTrigger>
                <SelectValue placeholder="Sélectionner un article" />
              </SelectTrigger>
              <SelectContent>
                {availableItems.map((it) => (
                  <SelectItem key={it.id} value={it.id}>
                    {it.productName || it.productType} — {it.productSerialNumber} (x{it.quantity})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {availableItems.length === 0 && (
              <p className="text-xs text-destructive mt-1">
                Aucun article disponible (tous ont été distribués).
              </p>
            )}
          </div>

          {selectedItem && (
            <div className="rounded-lg bg-muted/30 p-3 text-sm space-y-1">
              <p><span className="text-muted-foreground">Type:</span> {selectedItem.productType}</p>
              <p><span className="text-muted-foreground">S/N:</span> {selectedItem.productSerialNumber}</p>
              <p><span className="text-muted-foreground">Disponible:</span> {selectedItem.quantity}</p>
            </div>
          )}

          <div className="space-y-1.5">
            <Label className="text-sm">
              Quantité à distribuer <span className="text-destructive">*</span>
            </Label>
            <Input
              type="number"
              min={1}
              max={selectedItem?.quantity ?? 1}
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Annuler
            </Button>
            <Button
              type="submit"
              disabled={submitting || availableItems.length === 0}
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin mr-1" />}
              Distribuer
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}