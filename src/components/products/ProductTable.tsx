import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { Archive, ArchiveRestore, Eye, Pencil, Trash2, Search, ArrowUpDown, X } from "lucide-react";
import {
  CATEGORIES,
  type Category,
  type Product,
} from "@/types/product";
import {
  archiveProduct,
  deleteProduct,
  unarchiveProduct,
  useProducts,
  useProductTypes,
} from "@/store/productStore";
import { CategoryBadge } from "./CategoryBadge";
import { DeleteConfirmDialog } from "./DeleteConfirmDialog";
import { ArchiveConfirmDialog } from "./ArchiveConfirmDialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type SortKey = "name" | "brand" | "productType" | "createdAt";

export function ProductTable({
  initialCategory,
  initialBrand,
}: {
  initialCategory?: Category;
  initialBrand?: string;
}) {
  const products = useProducts();
  const productTypes = useProductTypes();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>(initialCategory ?? "all");
  const [type, setType] = useState<string>("all");
  const [sortKey, setSortKey] = useState<SortKey>("createdAt");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [toDelete, setToDelete] = useState<Product | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [archiveFilter, setArchiveFilter] = useState<string>("all");
  const [toArchive, setToArchive] = useState<Product | null>(null);
  const [archiving, setArchiving] = useState(false);
  const [brandFilter, setBrandFilter] = useState<string | null>(initialBrand ?? null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const arr = products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (type !== "all" && p.productType !== type) return false;
      if (archiveFilter === "active" && p.archived) return false;
      if (archiveFilter === "archived" && !p.archived) return false;
      if (brandFilter && p.brand !== brandFilter) return false;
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
      if (sortKey === "createdAt") cmp = a.createdAt.localeCompare(b.createdAt);
      else cmp = String(a[sortKey]).localeCompare(String(b[sortKey]));
      return sortDir === "asc" ? cmp : -cmp;
    });
    return arr;
  }, [products, query, category, type, archiveFilter, brandFilter, sortKey, sortDir]);

  function toggleSort(k: SortKey) {
    if (sortKey === k) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(k);
      setSortDir("asc");
    }
  }

  async function confirmDelete() {
    if (!toDelete) return;
    const name = toDelete.name;
    setDeleting(true);
    try {
      await deleteProduct(toDelete.id);
      setToDelete(null);
      toast.success(`"${name}" supprimé`);
    } catch (err) {
      toast.error("Erreur lors de la suppression");
      console.error(err);
    } finally {
      setDeleting(false);
    }
  }

  async function confirmArchive() {
    if (!toArchive) return;
    const name = toArchive.name;
    setArchiving(true);
    try {
      if (toArchive.archived) {
        await unarchiveProduct(toArchive.id);
        toast.success(`"${name}" annulé`);
      } else {
        await archiveProduct(toArchive.id);
        toast.success(`"${name}" envoyé`);
      }
      setToArchive(null);
    } catch (err) {
      toast.error("Erreur lors de l'envoi");
      console.error(err);
    } finally {
      setArchiving(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_180px_140px_140px]">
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
            {productTypes.map((t) => (
              <SelectItem key={t} value={t}>{t}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={archiveFilter} onValueChange={setArchiveFilter}>
          <SelectTrigger><SelectValue placeholder="Statut" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="active">En stock</SelectItem>
            <SelectItem value="archived">Envoyés</SelectItem>
            <SelectItem value="all">Tous</SelectItem>
          </SelectContent>
        </Select>
      </div>
      {brandFilter && (
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Filtré par marque :</span>
          <span className="inline-flex items-center gap-1 rounded-full border border-secondary/30 bg-secondary/10 px-3 py-1 text-sm font-medium text-secondary">
            {brandFilter}
            <button
              type="button"
              onClick={() => setBrandFilter(null)}
              className="ml-1 rounded-full p-0.5 hover:bg-secondary/20"
            >
              <X className="h-3 w-3" />
            </button>
          </span>
        </div>
      )}

      <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <Th onClick={() => toggleSort("name")}>Produit</Th>
                <Th onClick={() => toggleSort("productType")}>Type</Th>
                <Th>Série</Th>
                <Th onClick={() => toggleSort("brand")}>Marque</Th>
                <Th>Catégorie</Th>
                <Th onClick={() => toggleSort("createdAt")}>Créé le</Th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-muted-foreground">
                    Aucun produit ne correspond à vos filtres.
                  </td>
                </tr>
              ) : (
                filtered.map((p) => (
                  <tr key={p.id} className="border-t border-border hover:bg-muted/30">
                    <td className="px-4 py-3 font-medium text-foreground">
                      <span className="inline-flex items-center gap-2">
                        {p.name}
                        {p.archived && (
                          <span className="inline-flex items-center rounded-full border border-amber-300 bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700 dark:border-amber-600 dark:bg-amber-950 dark:text-amber-300">
                            Envoyé
                          </span>
                        )}
                      </span>
                      {p.distributionInfo && (
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          Envoyé par {p.distributionInfo.commercialName} le{" "}
                          {new Date(p.distributionInfo.distributedAt).toLocaleDateString("fr-FR", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      )}
                      {p.packAssignment && !p.archived && (
                        <p className="mt-0.5 text-xs text-amber-600 dark:text-amber-400">
                          Parti chez {p.packAssignment.salespersonName} (pack de secours)
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-3 text-foreground/80">{p.productType}</td>
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{p.serialNumber}</td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => setBrandFilter(p.brand)}
                        className="text-left font-medium text-foreground/80 hover:text-secondary transition-colors"
                      >
                        {p.brand}
                      </button>
                    </td>
                    <td className="px-4 py-3"><CategoryBadge category={p.category} /></td>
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
                          aria-label={p.archived ? "Annuler envoi" : "Envoyer"}
                          className="h-8 w-8 text-muted-foreground hover:bg-muted hover:text-foreground"
                          onClick={() => setToArchive(p)}
                        >
                          {p.archived ? <ArchiveRestore className="h-4 w-4" /> : <Archive className="h-4 w-4" />}
                        </Button>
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
                <div>
                    <div className="font-medium">
                      <span className="inline-flex items-center gap-2">
                        {p.name}
                        {p.archived && (
                          <span className="inline-flex items-center rounded-full border border-amber-300 bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700 dark:border-amber-600 dark:bg-amber-950 dark:text-amber-300">
                            Envoyé
                          </span>
                        )}
                      </span>
                      {p.distributionInfo && (
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          Envoyé par {p.distributionInfo.commercialName} le{" "}
                          {new Date(p.distributionInfo.distributedAt).toLocaleDateString("fr-FR", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      )}
                      {p.packAssignment && !p.archived && (
                        <p className="mt-0.5 text-xs text-amber-600 dark:text-amber-400">
                          Parti chez {p.packAssignment.salespersonName} (pack de secours)
                        </p>
                      )}
                    </div>
                    <div className="text-xs text-muted-foreground">
                        {p.productType} ·{" "}
                        <button
                          type="button"
                          onClick={() => setBrandFilter(p.brand)}
                          className="font-medium hover:text-secondary transition-colors"
                        >
                          {p.brand}
                        </button>
                      </div>
                  </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="font-mono">{p.serialNumber}</span>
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
                      aria-label={p.archived ? "Annuler envoi" : "Envoyer"}
                      className="h-8 w-8 text-muted-foreground"
                      onClick={() => setToArchive(p)}
                    >
                      {p.archived ? <ArchiveRestore className="h-4 w-4" /> : <Archive className="h-4 w-4" />}
                    </Button>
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
        loading={deleting}
      />

      <ArchiveConfirmDialog
        open={!!toArchive}
        onOpenChange={(v) => !v && setToArchive(null)}
        productName={toArchive?.name}
        onConfirm={confirmArchive}
        loading={archiving}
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
