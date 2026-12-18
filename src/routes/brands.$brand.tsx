import { createFileRoute, Link, useParams, useRouter } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowLeft, Tags, Trash2 } from "lucide-react";
import { useProducts, useProductsLoaded, deleteAllProductsByBrand } from "@/store/productStore";
import { ProductTable } from "@/components/products/ProductTable";
import { PageLoading } from "@/components/layout/PageLoading";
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
import type { Category } from "@/types/product";

export const Route = createFileRoute("/brands/$brand")({
  head: ({ params }) => ({
    meta: [
      { title: `${params.brand} — T-Link Stock Manager` },
      { name: "description", content: `Tous les produits de la marque ${params.brand}.` },
    ],
  }),
  component: BrandDetailPage,
  pendingComponent: PageLoading,
});

function BrandDetailPage() {
  const { brand } = useParams({ from: "/brands/$brand" });
  const router = useRouter();
  const productsLoaded = useProductsLoaded();
  const products = useProducts();
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const brandProducts = useMemo(
    () => products.filter((p) => p.brand === brand),
    [products, brand],
  );

  const activeCount = brandProducts.filter((p) => !p.archived).length;
  const archivedCount = brandProducts.filter((p) => p.archived).length;

  // Gather unique categories & types for stats
  const categories = useMemo(
    () => [...new Set(brandProducts.map((p) => p.category))] as Category[],
    [brandProducts],
  );
  const types = useMemo(
    () => [...new Set(brandProducts.map((p) => p.productType))],
    [brandProducts],
  );

  async function handleDeleteAll() {
    setDeleting(true);
    try {
      await deleteAllProductsByBrand(brand);
      setShowDeleteDialog(false);
      toast.success(`Tous les produits ${brand} ont été supprimés`);
      router.navigate({ to: "/brands" });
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
      {/* Header */}
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <Link
            to="/brands"
            className="mt-1 flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
            aria-label="Retour aux marques"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Marques</p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
                <Tags className="h-4 w-4" />
              </span>
              {brand}
            </h1>
          </div>
        </div>
        {brandProducts.length > 0 && (
          <Button
            variant="destructive"
            onClick={() => setShowDeleteDialog(true)}
            className="shrink-0"
          >
            <Trash2 className="h-4 w-4" />
            Supprimer tous
          </Button>
        )}
      </header>

      {/* Stats cards */}
      <div className="grid gap-4 sm:grid-cols-4">
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-xs text-muted-foreground uppercase tracking-wide">Total</p>
          <p className="mt-1 text-2xl font-semibold">{brandProducts.length}</p>
          <p className="text-xs text-muted-foreground">produits</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-xs text-muted-foreground uppercase tracking-wide">En stock</p>
          <p className="mt-1 text-2xl font-semibold text-green-600">{activeCount}</p>
          <p className="text-xs text-muted-foreground">disponibles</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-xs text-muted-foreground uppercase tracking-wide">Envoyés</p>
          <p className="mt-1 text-2xl font-semibold text-amber-600">{archivedCount}</p>
          <p className="text-xs text-muted-foreground">produits</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-xs text-muted-foreground uppercase tracking-wide">Catégories</p>
          <p className="mt-1 text-2xl font-semibold">{categories.length}</p>
          <p className="text-xs text-muted-foreground">
            {categories.join(" · ")}
          </p>
        </div>
      </div>

      {/* Type tags */}
      {types.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted-foreground">Types :</span>
          {types.map((t) => (
            <span
              key={t}
              className="inline-flex items-center rounded-full border border-border bg-muted/50 px-3 py-1 text-xs font-medium"
            >
              {t}
            </span>
          ))}
        </div>
      )}

      {/* Product table */}
      {brandProducts.length === 0 ? (
        <div className="rounded-xl border border-border bg-card px-5 py-12 text-center text-sm text-muted-foreground">
          Aucun produit trouvé pour la marque <strong>{brand}</strong>.
        </div>
      ) : (
        <ProductTable initialBrand={brand} />
      )}

      {/* Delete all confirmation dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Supprimer tous les produits ?</AlertDialogTitle>
            <AlertDialogDescription>
              Cela supprimera définitivement les <strong>{brandProducts.length}</strong> produits de la marque{" "}
              <span className="font-medium text-foreground">{brand}</span>.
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