import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
import { useProducts, useProductsLoaded } from "@/store/productStore";
import { ProductForm } from "@/components/products/ProductForm";
import { Button } from "@/components/ui/button";
import { PageLoading } from "@/components/layout/PageLoading";

export const Route = createFileRoute("/products/$id/edit")({
  head: () => ({
    meta: [
      { title: "Modifier le produit — T-Link Stock Manager" },
      { name: "description", content: "Modifier un produit dans le stock T-Link." },
    ],
  }),
  component: EditProductPage,
  pendingComponent: PageLoading,
});

function EditProductPage() {
  const { id } = useParams({ from: "/products/$id/edit" });
  const productsLoaded = useProductsLoaded();
  const products = useProducts();

  if (!productsLoaded) return <PageLoading />;

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="max-w-2xl mx-auto rounded-xl border border-border bg-card p-8 text-center shadow-sm">
        <h1 className="text-xl font-semibold">Produit non trouvé</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Ce produit a peut-être été supprimé.
        </p>
        <Button asChild className="mt-4">
          <Link to="/products">Retour aux produits</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <Link
          to="/products/$id"
          params={{ id: product.id }}
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="h-4 w-4" />
          Retour au produit
        </Link>
        <h1 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight">Modifier le produit</h1>
        <p className="text-sm text-muted-foreground mt-1">Mettre à jour les informations du produit.</p>
      </div>

      <div className="rounded-xl border border-border bg-card shadow-sm p-5 sm:p-6">
        <ProductForm product={product} />
      </div>
    </div>
  );
}
