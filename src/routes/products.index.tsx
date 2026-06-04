import { createFileRoute, Link } from "@tanstack/react-router";
import { PlusCircle } from "lucide-react";
import { ProductTable } from "@/components/products/ProductTable";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      { title: "Produits — T-Link Stock Manager" },
      { name: "description", content: "Parcourir, filtrer et gérer tous les produits télécom et réseau." },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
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
        <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Link to="/products/new">
            <PlusCircle className="h-4 w-4" />
            Ajouter un produit
          </Link>
        </Button>
      </header>

      <ProductTable />
    </div>
  );
}
