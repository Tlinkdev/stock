import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { C as CATEGORIES, P as PRODUCT_TYPES } from "./product-ChWY0FRW.mjs";
import { u as useProducts, e as deleteProduct, f as unarchiveProduct, g as archiveProduct } from "./productStore-BOFbqgqQ.mjs";
import { C as CategoryBadge } from "./CategoryBadge-BBEsUruV.mjs";
import { D as DeleteConfirmDialog, A as ArchiveConfirmDialog } from "./ArchiveConfirmDialog-CC7G2hQR.mjs";
import { I as Input } from "./input-CRqMiTeg.mjs";
import { B as Button } from "./button-BsAPMCLa.mjs";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-CejXIN5w.mjs";
import { I as Search, X, q as Eye, v as Pencil, J as ArchiveRestore, K as Archive, i as Trash2, O as ArrowUpDown } from "../_libs/lucide-react.mjs";
function ProductTable({
  initialCategory,
  initialBrand
}) {
  const products = useProducts();
  const [query, setQuery] = reactExports.useState("");
  const [category, setCategory] = reactExports.useState(initialCategory ?? "all");
  const [type, setType] = reactExports.useState("all");
  const [sortKey, setSortKey] = reactExports.useState("createdAt");
  const [sortDir, setSortDir] = reactExports.useState("desc");
  const [toDelete, setToDelete] = reactExports.useState(null);
  const [deleting, setDeleting] = reactExports.useState(false);
  const [archiveFilter, setArchiveFilter] = reactExports.useState("all");
  const [toArchive, setToArchive] = reactExports.useState(null);
  const [archiving, setArchiving] = reactExports.useState(false);
  const [brandFilter, setBrandFilter] = reactExports.useState(initialBrand ?? null);
  const filtered = reactExports.useMemo(() => {
    const q = query.trim().toLowerCase();
    const arr = products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (type !== "all" && p.productType !== type) return false;
      if (archiveFilter === "active" && p.archived) return false;
      if (archiveFilter === "archived" && !p.archived) return false;
      if (brandFilter && p.brand !== brandFilter) return false;
      if (!q) return true;
      return p.name.toLowerCase().includes(q) || p.serialNumber.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.productType.toLowerCase().includes(q);
    });
    arr.sort((a, b) => {
      let cmp = 0;
      if (sortKey === "createdAt") cmp = a.createdAt.localeCompare(b.createdAt);
      else cmp = String(a[sortKey]).localeCompare(String(b[sortKey]));
      return sortDir === "asc" ? cmp : -cmp;
    });
    return arr;
  }, [products, query, category, type, archiveFilter, brandFilter, sortKey, sortDir]);
  function toggleSort(k) {
    if (sortKey === k) setSortDir((d) => d === "asc" ? "desc" : "asc");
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_180px_140px_140px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            value: query,
            onChange: (e) => setQuery(e.target.value),
            placeholder: "Rechercher par nom, série, marque, type…",
            className: "pl-9"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: category, onValueChange: setCategory, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Catégorie" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "Toutes les catégories" }),
          CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c, children: c }, c))
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: type, onValueChange: setType, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Type" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "Tous les types" }),
          PRODUCT_TYPES.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: t, children: t }, t))
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: archiveFilter, onValueChange: setArchiveFilter, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Statut" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "active", children: "En stock" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "archived", children: "Envoyés" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "Tous" })
        ] })
      ] })
    ] }),
    brandFilter && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Filtré par marque :" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 rounded-full border border-secondary/30 bg-secondary/10 px-3 py-1 text-sm font-medium text-secondary", children: [
        brandFilter,
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setBrandFilter(null),
            className: "ml-1 rounded-full p-0.5 hover:bg-secondary/20",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3 w-3" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card shadow-sm overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden md:block overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { onClick: () => toggleSort("name"), children: "Produit" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { onClick: () => toggleSort("productType"), children: "Type" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { children: "Série" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { onClick: () => toggleSort("brand"), children: "Marque" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { children: "Catégorie" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { onClick: () => toggleSort("createdAt"), children: "Créé le" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right", children: "Actions" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 7, className: "px-4 py-12 text-center text-muted-foreground", children: "Aucun produit ne correspond à vos filtres." }) }) : filtered.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-border hover:bg-muted/30", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 font-medium text-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-2", children: [
              p.name,
              p.archived && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center rounded-full border border-amber-300 bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700 dark:border-amber-600 dark:bg-amber-950 dark:text-amber-300", children: "Envoyé" })
            ] }),
            p.distributionInfo && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-0.5 text-xs text-muted-foreground", children: [
              "Envoyé par ",
              p.distributionInfo.commercialName,
              " le",
              " ",
              new Date(p.distributionInfo.distributedAt).toLocaleDateString("fr-FR", {
                day: "numeric",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit"
              })
            ] }),
            p.packAssignment && !p.archived && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-0.5 text-xs text-amber-600 dark:text-amber-400", children: [
              "Parti chez ",
              p.packAssignment.salespersonName,
              " (pack de secours)"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-foreground/80", children: p.productType }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs text-muted-foreground", children: p.serialNumber }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setBrandFilter(p.brand),
              className: "text-left font-medium text-foreground/80 hover:text-secondary transition-colors",
              children: p.brand
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryBadge, { category: p.category }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: new Date(p.createdAt).toLocaleDateString() }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(IconLink, { to: "/products/$id", params: { id: p.id }, label: "Voir", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "h-4 w-4" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(IconLink, { to: "/products/$id/edit", params: { id: p.id }, label: "Modifier", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "h-4 w-4" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                "aria-label": p.archived ? "Annuler envoi" : "Envoyer",
                className: "h-8 w-8 text-muted-foreground hover:bg-muted hover:text-foreground",
                onClick: () => setToArchive(p),
                children: p.archived ? /* @__PURE__ */ jsxRuntimeExports.jsx(ArchiveRestore, { className: "h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Archive, { className: "h-4 w-4" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                "aria-label": "Supprimer",
                className: "h-8 w-8 text-destructive hover:bg-destructive/10 hover:text-destructive",
                onClick: () => setToDelete(p),
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" })
              }
            )
          ] }) })
        ] }, p.id)) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:hidden divide-y divide-border", children: filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-10 text-center text-muted-foreground text-sm", children: "Aucun produit ne correspond à vos filtres." }) : filtered.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-medium", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-2", children: [
              p.name,
              p.archived && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center rounded-full border border-amber-300 bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700 dark:border-amber-600 dark:bg-amber-950 dark:text-amber-300", children: "Envoyé" })
            ] }),
            p.distributionInfo && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-0.5 text-xs text-muted-foreground", children: [
              "Envoyé par ",
              p.distributionInfo.commercialName,
              " le",
              " ",
              new Date(p.distributionInfo.distributedAt).toLocaleDateString("fr-FR", {
                day: "numeric",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit"
              })
            ] }),
            p.packAssignment && !p.archived && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-0.5 text-xs text-amber-600 dark:text-amber-400", children: [
              "Parti chez ",
              p.packAssignment.salespersonName,
              " (pack de secours)"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
            p.productType,
            " ·",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setBrandFilter(p.brand),
                className: "font-medium hover:text-secondary transition-colors",
                children: p.brand
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between text-xs text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: p.serialNumber }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryBadge, { category: p.category }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(IconLink, { to: "/products/$id", params: { id: p.id }, label: "Voir", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "h-4 w-4" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(IconLink, { to: "/products/$id/edit", params: { id: p.id }, label: "Modifier", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "h-4 w-4" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                "aria-label": p.archived ? "Annuler envoi" : "Envoyer",
                className: "h-8 w-8 text-muted-foreground",
                onClick: () => setToArchive(p),
                children: p.archived ? /* @__PURE__ */ jsxRuntimeExports.jsx(ArchiveRestore, { className: "h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Archive, { className: "h-4 w-4" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                "aria-label": "Supprimer",
                className: "h-8 w-8 text-destructive",
                onClick: () => setToDelete(p),
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" })
              }
            )
          ] })
        ] })
      ] }, p.id)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      DeleteConfirmDialog,
      {
        open: !!toDelete,
        onOpenChange: (v) => !v && setToDelete(null),
        productName: toDelete?.name,
        onConfirm: confirmDelete,
        loading: deleting
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      ArchiveConfirmDialog,
      {
        open: !!toArchive,
        onOpenChange: (v) => !v && setToArchive(null),
        productName: toArchive?.name,
        onConfirm: confirmArchive,
        loading: archiving
      }
    )
  ] });
}
function Th({
  children,
  onClick,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "th",
    {
      className: `px-4 py-3 text-left font-medium ${onClick ? "cursor-pointer select-none hover:text-foreground" : ""} ${className}`,
      onClick,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1", children: [
        children,
        onClick && /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpDown, { className: "h-3 w-3 opacity-50" })
      ] })
    }
  );
}
function IconLink({
  to,
  params,
  label,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Link,
    {
      to,
      params,
      "aria-label": label,
      className: "inline-flex h-8 w-8 items-center justify-center rounded-md text-foreground/70 hover:bg-muted hover:text-foreground",
      children
    }
  );
}
export {
  ProductTable as P
};
