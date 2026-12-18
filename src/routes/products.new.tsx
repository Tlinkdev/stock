import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
import { ProductForm } from "@/components/products/ProductForm";
import { PageLoading } from "@/components/layout/PageLoading";

export const Route = createFileRoute("/products/new")({
  head: () => ({
    meta: [
      { title: "Ajouter un produit — T-Link Stock Manager" },
      { name: "description", content: "Ajouter un nouveau produit télécom ou réseau au stock T-Link." },
    ],
  }),
  component: NewProductPage,
  pendingComponent: PageLoading,
});

function NewProductPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <Link
          to="/products"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="h-4 w-4" />
          Retour aux produits
        </Link>
        <h1 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight">Ajouter un produit</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Remplissez les détails pour ajouter un nouveau produit à votre stock.
        </p>
      </div>

      <div className="rounded-xl border border-border bg-card shadow-sm p-5 sm:p-6">
        <ProductForm />
      </div>
    </div>
  );
}
