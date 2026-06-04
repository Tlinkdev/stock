import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { Eye, Pencil, Trash2, Search, ArrowUpDown } from "lucide-react";
import {
  CATEGORIES,
  PRODUCT_TYPES,
  type Category,
  type ProductType,
  type Status,
  type Product,
} from "@/types/product";
import { deleteProduct, useProducts } from "@/store/productStore";
import { StatusBadge } from "./StatusBadge";
import { CategoryBadge } from "./CategoryBadge";
import { DeleteConfirmDialog } from "./DeleteConfirmDialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type SortKey = "name" | "quantity" | "brand" | "productType" | "createdAt";

const STATUSES: Status[] = ["Available", "Low stock", "Out of stock"];

export function ProductTable({
  initialCategory,
}: {
  initialCategory?: Category;
}) {
  const products = useProducts();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>(initialCategory ?? "all");
  const [type, setType] = useState<string>("all");
  const [status, setStatus] = useState<string>("all");
  const [sortKey, setSortKey] = useState<SortKey>("createdAt");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [toDelete, setToDelete] = useState<Product | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const arr = products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (type !== "all" && p.productType !== type) return false;
      if (status !== "all" && p.status !== status) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.serialNumber.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.productType.toLowerCase().includes(q)
      );
    });

    arr.sort((a, b) => {
      let cmp = 0;
      if (sortKey === "quantity") cmp = a.quantity - b.quantity;
      else if (sortKey === "createdAt") cmp = a.createdAt.localeCompare(b.createdAt);
      else cmp = String(a[sortKey]).localeCompare(String(b[sortKey]));
      return sortDir === "asc" ? cmp : -cmp;
    });
    return arr;
  }, [products, query, category, type, status, sortKey, sortDir]);

  function toggleSort(k: SortKey) {
    if (sortKey === k) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(k);
      setSortDir("asc");
    }
  }

  function confirmDelete() {
    if (!toDelete) return;
    const name = toDelete.name;
    deleteProduct(toDelete.id);
    setToDelete(null);
    toast.success(`"${name}" supprimé`);
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_180px_180px_180px]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher par nom, série, marque, type…"
            className="pl-9"
          />
        </div>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger><SelectValue placeholder="Catégorie" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Toutes les catégories</SelectItem>
            {CATEGORIES.map((c) => (
              <SelectItem key={c} value={c}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={type} onValueChange={setType}>
          <SelectTrigger><SelectValue placeholder="Type" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous les types</SelectItem>
            {PRODUCT_TYPES.map((t) => (
              <SelectItem key={t} value={t}>{t}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger><SelectValue placeholder="Statut" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous les statuts</SelectItem>
            {STATUSES.map((s) => (
              <SelectItem key={s} value={s}>{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <Th onClick={() => toggleSort("name")}>Produit</Th>
                <Th onClick={() => toggleSort("productType")}>Type</Th>
                <Th onClick={() => toggleSort("quantity")} className="text-right">Qté</Th>
                <Th>Série</Th>
                <Th onClick={() => toggleSort("brand")}>Marque</Th>
                <Th>Catégorie</Th>
                <Th>Statut</Th>
                <Th onClick={() => toggleSort("createdAt")}>Créé le</Th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-4 py-12 text-center text-muted-foreground">
                    Aucun produit ne correspond à vos filtres.
                  </td>
                </tr>
              ) : (
                filtered.map((p) => (
                  <tr key={p.id} className="border-t border-border hover:bg-muted/30">
                    <td className="px-4 py-3 font-medium text-foreground">{p.name}</td>
                    <td className="px-4 py-3 text-foreground/80">{p.productType}</td>
                    <td className="px-4 py-3 text-right tabular-nums font-medium">{p.quantity}</td>
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{p.serialNumber}</td>
                    <td className="px-4 py-3">{p.brand}</td>
                    <td className="px-4 py-3"><CategoryBadge category={p.category} /></td>
                    <td className="px-4 py-3"><StatusBadge status={p.status} /></td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {new Date(p.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1">
                        <IconLink to="/products/$id" params={{ id: p.id }} label="Voir">
                          <Eye className="h-4 w-4" />
                        </IconLink>
                        <IconLink to="/products/$id/edit" params={{ id: p.id }} label="Modifier">
                          <Pencil className="h-4 w-4" />
                        </IconLink>
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label="Supprimer"
                          className="h-8 w-8 text-destructive hover:bg-destructive/10 hover:text-destructive"
                          onClick={() => setToDelete(p)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="md:hidden divide-y divide-border">
          {filtered.length === 0 ? (
            <div className="px-4 py-10 text-center text-muted-foreground text-sm">
              Aucun produit ne correspond à vos filtres.
            </div>
          ) : (
            filtered.map((p) => (
              <div key={p.id} className="p-4 space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-medium">{p.name}</div>
                    <div className="text-xs text-muted-foreground">{p.productType} · {p.brand}</div>
                  </div>
                  <StatusBadge status={p.status} />
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="font-mono">{p.serialNumber}</span>
                  <span>Qté : <span className="font-semibold text-foreground">{p.quantity}</span></span>
                </div>
                <div className="flex items-center justify-between">
                  <CategoryBadge category={p.category} />
                  <div className="flex gap-1">
                    <IconLink to="/products/$id" params={{ id: p.id }} label="Voir">
                      <Eye className="h-4 w-4" />
                    </IconLink>
                    <IconLink to="/products/$id/edit" params={{ id: p.id }} label="Modifier">
                      <Pencil className="h-4 w-4" />
                    </IconLink>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Supprimer"
                      className="h-8 w-8 text-destructive"
                      onClick={() => setToDelete(p)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <DeleteConfirmDialog
        open={!!toDelete}
        onOpenChange={(v) => !v && setToDelete(null)}
        productName={toDelete?.name}
        onConfirm={confirmDelete}
      />
    </div>
  );
}

function Th({
  children,
  onClick,
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <th
      className={`px-4 py-3 text-left font-medium ${onClick ? "cursor-pointer select-none hover:text-foreground" : ""} ${className}`}
      onClick={onClick}
    >
      <span className="inline-flex items-center gap-1">
        {children}
        {onClick && <ArrowUpDown className="h-3 w-3 opacity-50" />}
      </span>
    </th>
  );
}

function IconLink({
  to,
  params,
  label,
  children,
}: {
  to: "/products/$id" | "/products/$id/edit";
  params: { id: string };
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      to={to}
      params={params}
      aria-label={label}
      className="inline-flex h-8 w-8 items-center justify-center rounded-md text-foreground/70 hover:bg-muted hover:text-foreground"
    >
      {children}
    </Link>
  );
}
