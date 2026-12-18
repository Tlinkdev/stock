import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo } from "react";
import { Tags, ArrowRight } from "lucide-react";
import { useProducts, useProductsLoaded } from "@/store/productStore";
import { PageLoading } from "@/components/layout/PageLoading";

export const Route = createFileRoute("/brands")({
  head: () => ({
    meta: [
      { title: "Marques — T-Link Stock Manager" },
      { name: "description", content: "Tous les produits regroupés par marque." },
    ],
  }),
  component: BrandsPage,
  pendingComponent: PageLoading,
});

const brandColors = [
  { bar: "bg-blue-600", chip: "text-blue-600" },
  { bar: "bg-emerald-600", chip: "text-emerald-600" },
  { bar: "bg-violet-600", chip: "text-violet-600" },
  { bar: "bg-amber-600", chip: "text-amber-600" },
  { bar: "bg-rose-600", chip: "text-rose-600" },
  { bar: "bg-cyan-600", chip: "text-cyan-600" },
  { bar: "bg-orange-600", chip: "text-orange-600" },
  { bar: "bg-teal-600", chip: "text-teal-600" },
  { bar: "bg-indigo-600", chip: "text-indigo-600" },
  { bar: "bg-pink-600", chip: "text-pink-600" },
];

function BrandsPage() {
  const productsLoaded = useProductsLoaded();
  const products = useProducts();

  const brands = useMemo(() => {
    const map = new Map<string, typeof products>();
    for (const p of products) {
      const list = map.get(p.brand) ?? [];
      list.push(p);
      map.set(p.brand, list);
    }
    return Array.from(map.entries())
      .map(([brand, items]) => ({ brand, items }))
      .sort((a, b) => a.brand.localeCompare(b.brand));
  }, [products]);

  if (!productsLoaded) return <PageLoading />;

  return (
    <div className="space-y-8">
      <header>
        <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Inventaire</p>
        <h1 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight">Marques</h1>
        <p className="text-sm text-muted-foreground mt-1">
          {brands.length} marque{brands.length !== 1 ? "s" : ""} · {products.length} produit{products.length !== 1 ? "s" : ""}
        </p>
      </header>

      {brands.length === 0 ? (
        <div className="rounded-xl border border-border bg-card px-5 py-12 text-center text-sm text-muted-foreground">
          Aucune marque enregistrée pour le moment.
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {brands.map(({ brand, items }, i) => {
            const color = brandColors[i % brandColors.length];
            const activeCount = items.filter((p) => !p.archived).length;
            const archivedCount = items.filter((p) => p.archived).length;
            return (
              <div
                key={brand}
                className="rounded-xl border border-border bg-card shadow-sm overflow-hidden hover:shadow-md transition-shadow"
              >
                <Link
                  to="/brands/$brand"
                  params={{ brand }}
                  className="flex items-center gap-3 border-b border-border px-5 py-4 hover:bg-muted/30 transition-colors"
                >
                  <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${color.bar} text-white`}>
                    <Tags className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-base font-semibold truncate">{brand}</h2>
                    <p className="text-xs text-muted-foreground">
                      {items.length} produit{items.length !== 1 ? "s" : ""}
                      {activeCount > 0 && ` · ${activeCount} en stock`}
                      {archivedCount > 0 && ` · ${archivedCount} envoyé${archivedCount > 1 ? "s" : ""}`}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0" />
                </Link>

                <ul className="divide-y divide-border">
                  {items.length === 0 ? (
                    <li className="px-5 py-6 text-sm text-muted-foreground text-center">
                      Aucun produit dans cette marque.
                    </li>
                  ) : (
                    items.map((p) => (
                      <li key={p.id}>
                        <Link
                          to="/products/$id"
                          params={{ id: p.id }}
                          className="flex items-center justify-between gap-3 px-5 py-3 hover:bg-muted/30 transition-colors"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-foreground truncate">
                              {p.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {p.productType} · <span className="font-mono">{p.serialNumber}</span>
                            </p>
                          </div>
                          {p.archived ? (
                            <span className="shrink-0 inline-flex items-center rounded-full border border-amber-300 bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700 dark:border-amber-600 dark:bg-amber-950 dark:text-amber-300">
                              Envoyé
                            </span>
                          ) : (
                            <span className="shrink-0 inline-flex items-center rounded-full border border-green-300 bg-green-50 px-2 py-0.5 text-xs font-medium text-green-700 dark:border-green-600 dark:bg-green-950 dark:text-green-300">
                              En stock
                            </span>
                          )}
                        </Link>
                      </li>
                    ))
                  )}
                </ul>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}