import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowRight, PlusCircle, Search, Shapes } from "lucide-react";
import { useProducts, useProductsLoaded, useProductTypes } from "@/store/productStore";
import { groupProductsByType, type ProductTypeSort } from "@/lib/product-types";
import { PageLoading } from "@/components/layout/PageLoading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const Route = createFileRoute("/product-types")({
  head: () => ({
    meta: [
      { title: "Types de produits — T-Link Stock Manager" },
      { name: "description", content: "Produits regroupés et triés par type de produit." },
    ],
  }),
  component: ProductTypesPage,
  pendingComponent: PageLoading,
});

function ProductTypesPage() {
  const productsLoaded = useProductsLoaded();
  const products = useProducts();
  const types = useProductTypes();
  const [selectedType, setSelectedType] = useState("all");
  const [sort, setSort] = useState<ProductTypeSort>("name-asc");
  const [query, setQuery] = useState("");

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    const visibleTypes = selectedType === "all" ? types : types.filter((t) => t === selectedType);
    const matching = q
      ? products.filter((p) =>
          [p.name, p.brand, p.serialNumber, p.productType].some((v) => v.toLowerCase().includes(q)),
        )
      : products;
    const result = groupProductsByType(matching, visibleTypes, sort);
    return q ? result.filter((g) => g.items.length > 0) : result;
  }, [products, types, selectedType, sort, query]);

  if (!productsLoaded) return <PageLoading />;

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Inventaire</p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight">
            Types de produits
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {types.length} types. Pour en créer un, ajoutez un produit et choisissez « Nouveau type
            ».
          </p>
        </div>
        <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Link to="/products/new">
            <PlusCircle className="h-4 w-4" />
            Ajouter un produit
          </Link>
        </Button>
      </header>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="pl-9"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher un produit ou un type"
            aria-label="Rechercher un produit ou un type"
          />
        </div>
        <Select value={selectedType} onValueChange={setSelectedType}>
          <SelectTrigger aria-label="Filtrer par type">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous les types</SelectItem>
            {types.map((t) => (
              <SelectItem key={t} value={t}>
                {t}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={sort} onValueChange={(v) => setSort(v as ProductTypeSort)}>
          <SelectTrigger aria-label="Trier les types">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="name-asc">Nom du type (A → Z)</SelectItem>
            <SelectItem value="name-desc">Nom du type (Z → A)</SelectItem>
            <SelectItem value="count-desc">Plus de produits d'abord</SelectItem>
            <SelectItem value="count-asc">Moins de produits d'abord</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {groups.length === 0 && (
        <p className="rounded-xl border border-border bg-card px-5 py-10 text-center text-sm text-muted-foreground">
          Aucun produit ne correspond à votre recherche.
        </p>
      )}

      {groups.map(({ type, items }) => (
        <section
          key={type}
          className="rounded-xl border border-border bg-card shadow-sm overflow-hidden"
        >
          <div className="flex items-center gap-3 border-b border-border px-5 py-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[color:var(--brand-blue)] text-white">
              <Shapes className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <h2 className="text-base font-semibold break-words">{type}</h2>
              <p className="text-xs text-muted-foreground">
                {items.length} produit{items.length > 1 ? "s" : ""}
              </p>
            </div>
          </div>

          {items.length === 0 ? (
            <p className="px-5 py-6 text-center text-sm text-muted-foreground">
              Aucun produit de ce type pour le moment.
            </p>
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
                          {p.brand} · {p.category}
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-2 text-xs text-muted-foreground">
                      <span className="font-mono truncate">{p.serialNumber}</span>
                      {p.archived && <span>Archivé</span>}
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
