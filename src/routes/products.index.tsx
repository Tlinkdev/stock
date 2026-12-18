import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PlusCircle, Trash2 } from "lucide-react";
import { useProducts, useProductsLoaded, deleteAllProducts } from "@/store/productStore";
import { ProductTable } from "@/components/products/ProductTable";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { toast } from "sonner";
import { PageLoading } from "@/components/layout/PageLoading";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      { title: "Produits — T-Link Stock Manager" },
      { name: "description", content: "Parcourir, filtrer et gérer tous les produits télécom et réseau." },
    ],
  }),
  component: ProductsPage,
  pendingComponent: PageLoading,
});

function ProductsPage() {
  const productsLoaded = useProductsLoaded();
  const products = useProducts();
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [deleting, setDeleting] = useState(false);

  async function handleDeleteAll() {
    setDeleting(true);
    try {
      await deleteAllProducts();
      setShowDeleteDialog(false);
      toast.success("Tous les produits ont été supprimés");
    } catch (err) {
      toast.error("Erreur lors de la suppression");
      console.error(err);
    } finally {
      setDeleting(false);
    }
  }

  if (!productsLoaded) return <PageLoading />;

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Inventaire</p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight">Produits</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Rechercher, filtrer et gérer chaque produit en stock.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {products.length > 0 && (
            <Button
              variant="destructive"
              onClick={() => setShowDeleteDialog(true)}
            >
              <Trash2 className="h-4 w-4" />
              Supprimer tous
            </Button>
          )}
          <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Link to="/products/new">
              <PlusCircle className="h-4 w-4" />
              Ajouter un produit
            </Link>
          </Button>
        </div>
      </header>

      <ProductTable />

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Supprimer tous les produits ?</AlertDialogTitle>
            <AlertDialogDescription>
              Cela supprimera définitivement les <strong>{products.length}</strong> produits du stock.
              Cette action est irréversible.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleting}>Annuler</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteAll}
              disabled={deleting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {deleting ? "Suppression…" : "Tout supprimer"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
