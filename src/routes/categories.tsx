import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Layers, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { updateProduct, useProducts, useProductsLoaded } from "@/store/productStore";
import { CATEGORIES, type Category } from "@/types/product";
import { PageLoading } from "@/components/layout/PageLoading";

export const Route = createFileRoute("/categories")({
  head: () => ({
    meta: [
      { title: "Catégories de stock — T-Link Stock Manager" },
      { name: "description", content: "Produits regroupés en quatre catégories : SEWAN, Classique, SEWAN reconditionné et Classique reconditionné." },
    ],
  }),
  component: CategoriesPage,
  pendingComponent: PageLoading,
});

const accents: Record<Category, { bar: string; chip: string }> = {
  SEWAN: { bar: "bg-[color:var(--brand-blue)]", chip: "text-[color:var(--brand-blue)]" },
  Classique: { bar: "bg-[color:var(--brand-green)]", chip: "text-[color:var(--brand-green)]" },
  "SEWAN reconditionné": { bar: "bg-[color:var(--brand-blue)]/70", chip: "text-[color:var(--brand-blue)]" },
  "Classique reconditionné": { bar: "bg-[color:var(--brand-green)]/70", chip: "text-[color:var(--brand-green)]" },
};

function CategoriesPage() {
  const productsLoaded = useProductsLoaded();
  const products = useProducts();
  const [draggedProductId, setDraggedProductId] = useState<string | null>(null);
  const [dragOverCategory, setDragOverCategory] = useState<Category | null>(null);

  const grouped = useMemo(() => {
    return CATEGORIES.map((c) => ({
      category: c,
      items: products.filter((p) => p.category === c),
    }));
  }, [products]);

  if (!productsLoaded) return <PageLoading />;

  function handleDragStart(e: React.DragEvent, productId: string) {
    setDraggedProductId(productId);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", productId);
  }

  function handleDragEnd() {
    setDraggedProductId(null);
    setDragOverCategory(null);
  }

  function handleDragOver(e: React.DragEvent, category: Category) {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setDragOverCategory(category);
  }

  function handleDragLeave(e: React.DragEvent, category: Category) {
    // Only clear if we're actually leaving the section
    const related = e.relatedTarget as Node | null;
    const section = e.currentTarget as Node;
    if (!section.contains(related)) {
      setDragOverCategory((prev) => (prev === category ? null : prev));
    }
  }

  async function handleDrop(e: React.DragEvent, targetCategory: Category) {
    e.preventDefault();
    const productId = e.dataTransfer.getData("text/plain");
    const product = products.find((p) => p.id === productId);
    if (!product || product.category === targetCategory) {
      setDraggedProductId(null);
      setDragOverCategory(null);
      return;
    }
    try {
      await updateProduct(productId, {
        name: product.name,
        productType: product.productType,
        serialNumber: product.serialNumber,
        brand: product.brand,
        category: targetCategory,
        description: product.description,
      });
      toast.success(`"${product.name}" déplacé vers ${targetCategory}`);
    } catch (err) {
      toast.error("Erreur lors du déplacement");
      console.error(err);
    } finally {
      setDraggedProductId(null);
      setDragOverCategory(null);
    }
  }

  return (
    <div className="space-y-8">
      <header>
        <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Inventaire</p>
        <h1 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight">Catégories de stock</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Les produits sont répartis en quatre sections de stock.
        </p>
      </header>

      {grouped.map(({ category, items }) => {
        const isOver = dragOverCategory === category;
        return (
        <section
          key={category}
          className={`rounded-xl border shadow-sm overflow-hidden transition-colors ${
            isOver
              ? "border-secondary border-2 bg-secondary/5"
              : "border-border bg-card"
          } ${draggedProductId ? "min-h-[120px]" : ""}`}
          onDragOver={(e) => handleDragOver(e, category)}
          onDragLeave={(e) => handleDragLeave(e, category)}
          onDrop={(e) => handleDrop(e, category)}
        >
          <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-4">
            <div className="flex items-center gap-3">
              <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${accents[category].bar} text-white`}>
                <Layers className="h-4 w-4" />
              </span>
              <div>
                <h2 className="text-base font-semibold">{category}</h2>
                <p className="text-xs text-muted-foreground">
                  {items.length} produit{items.length !== 1 ? "s" : ""}
                </p>
              </div>
            </div>
            <span className={`text-xs font-medium uppercase tracking-wide ${accents[category].chip}`}>
              {category}
            </span>
          </div>

          {items.length === 0 ? (
            <div className={`px-5 py-10 text-center text-sm text-muted-foreground ${isOver ? "opacity-50" : ""}`}>
              {isOver ? "Déposer ici pour déplacer le produit" : "Aucun produit dans cette catégorie pour le moment."}
            </div>
          ) : (
            <ul className="grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((p) => (
                <li key={p.id}>
                  <div
                    draggable
                    onDragStart={(e) => handleDragStart(e, p.id)}
                    onDragEnd={handleDragEnd}
                    className={`group block rounded-lg border p-4 transition-colors ${
                      draggedProductId === p.id
                        ? "opacity-30 border-dashed border-muted-foreground"
                        : "border-border bg-background hover:border-secondary/40 hover:bg-card"
                    }`}
                  >
                    <Link
                      to="/products/$id"
                      params={{ id: p.id }}
                      className="block"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-medium text-foreground truncate group-hover:text-secondary">
                            {p.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {p.productType} · {p.brand}
                          </p>
                        </div>
                        <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                      </div>
                      <div className="mt-3 text-xs">
                        <span className="font-mono text-muted-foreground">{p.serialNumber}</span>
                      </div>
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      );})}
    </div>
  );
}
