import { createFileRoute, Link, useNavigate, useParams } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronLeft, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { deleteProduct, useProducts } from "@/store/productStore";
import { StatusBadge } from "@/components/products/StatusBadge";
import { CategoryBadge } from "@/components/products/CategoryBadge";
import { DeleteConfirmDialog } from "@/components/products/DeleteConfirmDialog";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/products/$id")({
  head: () => ({
    meta: [
      { title: "Détails du produit — T-Link Stock Manager" },
      { name: "description", content: "Vue détaillée d'un produit du stock T-Link." },
    ],
  }),
  component: ProductDetailsPage,
});

function ProductDetailsPage() {
  const { id } = useParams({ from: "/products/$id" });
  const products = useProducts();
  const product = products.find((p) => p.id === id);
  const navigate = useNavigate();
  const [confirmOpen, setConfirmOpen] = useState(false);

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

  function handleDelete() {
    if (!product) return;
    const name = product.name;
    deleteProduct(product.id);
    toast.success(`"${name}" supprimé`);
    navigate({ to: "/products" });
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            <ChevronLeft className="h-4 w-4" />
            Retour aux produits
          </Link>
          <h1 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight">
            {product.name}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <CategoryBadge category={product.category} />
            <StatusBadge status={product.status} />
            <span className="text-sm text-muted-foreground">{product.productType}</span>
          </div>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline">
            <Link to="/products/$id/edit" params={{ id: product.id }}>
              <Pencil className="h-4 w-4" />
              Modifier
            </Link>
          </Button>
          <Button
            variant="outline"
            className="text-destructive border-destructive/30 hover:bg-destructive/10 hover:text-destructive"
            onClick={() => setConfirmOpen(true)}
          >
            <Trash2 className="h-4 w-4" />
            Supprimer
          </Button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-xl border border-border bg-card shadow-sm p-5 sm:p-6">
          <h2 className="text-sm font-semibold text-foreground/80 mb-4">Détails</h2>
          <dl className="grid gap-4 sm:grid-cols-2 text-sm">
            <Item label="Nom du produit" value={product.name} />
            <Item label="Type de produit" value={product.productType} />
            <Item label="Marque" value={product.brand} />
            <Item label="Numéro de série" value={product.serialNumber} mono />
            <Item label="Quantité" value={String(product.quantity)} />
            <Item label="Catégorie de stock" value={product.category} />
          </dl>
          <div className="mt-6">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Description</p>
            <p className="mt-1 text-sm whitespace-pre-wrap">
              {product.description || (
                <span className="text-muted-foreground italic">Aucune description fournie.</span>
              )}
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card shadow-sm p-5 sm:p-6 space-y-4">
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Statut</p>
            <div className="mt-1.5">
              <StatusBadge status={product.status} />
            </div>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Créé le</p>
            <p className="mt-1 text-sm">{new Date(product.createdAt).toLocaleString()}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Dernière mise à jour</p>
            <p className="mt-1 text-sm">{new Date(product.updatedAt).toLocaleString()}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">ID du produit</p>
            <p className="mt-1 text-sm font-mono">{product.id}</p>
          </div>
        </div>
      </div>

      <DeleteConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        productName={product.name}
        onConfirm={handleDelete}
      />
    </div>
  );
}

function Item({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-muted-foreground">{label}</dt>
      <dd className={`mt-0.5 text-sm ${mono ? "font-mono" : ""}`}>{value}</dd>
    </div>
  );
}
