import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { a as useProductsLoaded, u as useProducts, d as deleteProduct, c as unarchiveProduct, e as archiveProduct } from "./productStore-2SPH_Rzn.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { C as CATEGORIES, P as PRODUCT_TYPES } from "./product-CzLKhpty.mjs";
import { C as CategoryBadge } from "./CategoryBadge-zzODTM9T.mjs";
import { D as DeleteConfirmDialog, A as ArchiveConfirmDialog } from "./ArchiveConfirmDialog-DoNk_jY3.mjs";
import { I as Input } from "./input-BGJdwged.mjs";
import { P as PageLoading, B as Button } from "./router-Yxk2pobE.mjs";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-Cf96qJjn.mjs";
import "../_libs/seroval.mjs";
import { t as CirclePlus, y as Search, k as Eye, p as Pencil, z as ArchiveRestore, D as Archive, T as Trash2, F as ArrowUpDown } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "./createSsrRpc-DQ-rZ5qg.mjs";
import "./server-CF9OrL2Z.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "../_libs/zod.mjs";
import "./alert-dialog-DGs_cjTU.mjs";
import "../_libs/radix-ui__react-alert-dialog.mjs";
import "../_libs/radix-ui__react-context.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/radix-ui__react-dialog.mjs";
import "../_libs/radix-ui__primitive.mjs";
import "../_libs/radix-ui__react-id.mjs";
import "../_libs/@radix-ui/react-use-layout-effect+[...].mjs";
import "../_libs/@radix-ui/react-use-controllable-state+[...].mjs";
import "../_libs/@radix-ui/react-dismissable-layer+[...].mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/@radix-ui/react-use-callback-ref+[...].mjs";
import "../_libs/@radix-ui/react-use-escape-keydown+[...].mjs";
import "../_libs/radix-ui__react-focus-scope.mjs";
import "../_libs/radix-ui__react-portal.mjs";
import "../_libs/radix-ui__react-presence.mjs";
import "../_libs/radix-ui__react-focus-guards.mjs";
import "../_libs/react-remove-scroll.mjs";
import "tslib";
import "../_libs/react-remove-scroll-bar.mjs";
import "../_libs/react-style-singleton.mjs";
import "../_libs/get-nonce.mjs";
import "../_libs/use-sidecar.mjs";
import "../_libs/use-callback-ref.mjs";
import "../_libs/aria-hidden.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "../_libs/supabase__functions-js.mjs";
import "../_libs/class-variance-authority.mjs";
import "../_libs/radix-ui__react-select.mjs";
import "../_libs/radix-ui__number.mjs";
import "../_libs/radix-ui__react-collection.mjs";
import "../_libs/radix-ui__react-direction.mjs";
import "../_libs/radix-ui__react-popper.mjs";
import "../_libs/floating-ui__react-dom.mjs";
import "../_libs/floating-ui__dom.mjs";
import "../_libs/floating-ui__core.mjs";
import "../_libs/floating-ui__utils.mjs";
import "../_libs/radix-ui__react-arrow.mjs";
import "../_libs/radix-ui__react-use-size.mjs";
import "../_libs/radix-ui__react-use-previous.mjs";
import "../_libs/@radix-ui/react-visually-hidden+[...].mjs";
function ProductTable({
  initialCategory
}) {
  const products = useProducts();
  const [query, setQuery] = reactExports.useState("");
  const [category, setCategory] = reactExports.useState(initialCategory ?? "all");
  const [type, setType] = reactExports.useState("all");
  const [sortKey, setSortKey] = reactExports.useState("createdAt");
  const [sortDir, setSortDir] = reactExports.useState("desc");
  const [toDelete, setToDelete] = reactExports.useState(null);
  const [deleting, setDeleting] = reactExports.useState(false);
  const [archiveFilter, setArchiveFilter] = reactExports.useState("active");
  const [toArchive, setToArchive] = reactExports.useState(null);
  const [archiving, setArchiving] = reactExports.useState(false);
  const filtered = reactExports.useMemo(() => {
    const q = query.trim().toLowerCase();
    const arr = products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (type !== "all" && p.productType !== type) return false;
      if (archiveFilter === "active" && p.archived) return false;
      if (archiveFilter === "archived" && !p.archived) return false;
      if (!q) return true;
      return p.name.toLowerCase().includes(q) || p.serialNumber.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.productType.toLowerCase().includes(q);
    });
    arr.sort((a, b) => {
      let cmp = 0;
      if (sortKey === "quantity") cmp = a.quantity - b.quantity;
      else if (sortKey === "createdAt") cmp = a.createdAt.localeCompare(b.createdAt);
      else cmp = String(a[sortKey]).localeCompare(String(b[sortKey]));
      return sortDir === "asc" ? cmp : -cmp;
    });
    return arr;
  }, [products, query, category, type, archiveFilter, sortKey, sortDir]);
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
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card shadow-sm overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden md:block overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { onClick: () => toggleSort("name"), children: "Produit" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { onClick: () => toggleSort("productType"), children: "Type" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { onClick: () => toggleSort("quantity"), className: "text-right", children: "Qté" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { children: "Série" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { onClick: () => toggleSort("brand"), children: "Marque" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { children: "Catégorie" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { onClick: () => toggleSort("createdAt"), children: "Créé le" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right", children: "Actions" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 8, className: "px-4 py-12 text-center text-muted-foreground", children: "Aucun produit ne correspond à vos filtres." }) }) : filtered.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-border hover:bg-muted/30", children: [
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
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-foreground/80", children: p.productType }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right tabular-nums font-medium", children: p.quantity }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs text-muted-foreground", children: p.serialNumber }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: p.brand }),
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
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
            p.productType,
            " · ",
            p.brand
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: p.serialNumber }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            "Qté : ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: p.quantity })
          ] })
        ] }),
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
function ProductsPage() {
  const productsLoaded = useProductsLoaded();
  if (!productsLoaded) return /* @__PURE__ */ jsxRuntimeExports.jsx(PageLoading, {});
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "flex flex-wrap items-end justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.18em] text-muted-foreground", children: "Inventaire" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-1 text-2xl sm:text-3xl font-semibold tracking-tight", children: "Produits" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Rechercher, filtrer et gérer chaque produit en stock." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, className: "bg-primary text-primary-foreground hover:bg-primary/90", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/products/new", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "h-4 w-4" }),
        "Ajouter un produit"
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ProductTable, {})
  ] });
}
export {
  ProductsPage as component
};
