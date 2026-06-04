import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo } from "react";
import { Layers, ArrowRight } from "lucide-react";
import { useProducts } from "@/store/productStore";
import { CATEGORIES, type Category } from "@/types/product";
import { StatusBadge } from "@/components/products/StatusBadge";

export const Route = createFileRoute("/categories")({
  head: () => ({
    meta: [
      { title: "Catégories de stock — T-Link Stock Manager" },
      { name: "description", content: "Produits regroupés par stock SEWAN, Classique et Reconditionné." },
    ],
  }),
  component: CategoriesPage,
});

const accents: Record<Category, { bar: string; chip: string }> = {
  SEWAN: { bar: "bg-[color:var(--brand-blue)]", chip: "text-[color:var(--brand-blue)]" },
  Classique: { bar: "bg-[color:var(--brand-green)]", chip: "text-[color:var(--brand-green)]" },
  Reconditionné: { bar: "bg-muted-foreground/60", chip: "text-muted-foreground" },
};

function CategoriesPage() {
  const products = useProducts();

  const grouped = useMemo(() => {
    return CATEGORIES.map((c) => ({
      category: c,
      items: products.filter((p) => p.category === c),
    }));
  }, [products]);

  return (
    <div className="space-y-8">
      <header>
        <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Inventaire</p>
        <h1 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight">Catégories de stock</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Les produits sont répartis en trois sections de stock.
        </p>
      </header>

      {grouped.map(({ category, items }) => (
        <section key={category} className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
          <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-4">
            <div className="flex items-center gap-3">
              <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${accents[category].bar} text-white`}>
                <Layers className="h-4 w-4" />
              </span>
              <div>
                <h2 className="text-base font-semibold">{category}</h2>
                <p className="text-xs text-muted-foreground">
                  {items.length} produit{items.length !== 1 ? "s" : ""} ·{" "}
                  {items.reduce((s, p) => s + p.quantity, 0)} en stock
                </p>
              </div>
            </div>
            <span className={`text-xs font-medium uppercase tracking-wide ${accents[category].chip}`}>
              {category}
            </span>
          </div>

          {items.length === 0 ? (
            <div className="px-5 py-10 text-center text-sm text-muted-foreground">
              Aucun produit dans cette catégorie pour le moment.
            </div>
          ) : (
            <ul className="grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((p) => (
                <li key={p.id}>
                  <Link
                    to="/products/$id"
                    params={{ id: p.id }}
                    className="group block rounded-lg border border-border bg-background p-4 transition-colors hover:border-secondary/40 hover:bg-card"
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
                    <div className="mt-3 flex items-center justify-between text-xs">
                      <span className="font-mono text-muted-foreground">{p.serialNumber}</span>
                      <span className="font-semibold tabular-nums text-foreground">
                        Qté {p.quantity}
                      </span>
                    </div>
                    <div className="mt-2">
                      <StatusBadge status={p.status} />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}
