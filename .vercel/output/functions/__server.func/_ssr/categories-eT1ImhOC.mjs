import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { u as useProductsLoaded, a as useProducts, b as updateProduct } from "./productStore-BrxhzpLM.mjs";
import { C as CATEGORIES } from "./product-CzLKhpty.mjs";
import { P as PageLoading } from "./router-tdLLcAk3.mjs";
import "../_libs/seroval.mjs";
import { b as Layers, A as ArrowRight } from "../_libs/lucide-react.mjs";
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
import "./createSsrRpc-uyaS7Ylb.mjs";
import "./server-DFBbliVd.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "../_libs/zod.mjs";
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
import "tslib";
import "../_libs/supabase__functions-js.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/class-variance-authority.mjs";
const accents = {
  SEWAN: {
    bar: "bg-[color:var(--brand-blue)]",
    chip: "text-[color:var(--brand-blue)]"
  },
  Classique: {
    bar: "bg-[color:var(--brand-green)]",
    chip: "text-[color:var(--brand-green)]"
  },
  Reconditionné: {
    bar: "bg-muted-foreground/60",
    chip: "text-muted-foreground"
  }
};
function CategoriesPage() {
  const productsLoaded = useProductsLoaded();
  const products = useProducts();
  const [draggedProductId, setDraggedProductId] = reactExports.useState(null);
  const [dragOverCategory, setDragOverCategory] = reactExports.useState(null);
  const grouped = reactExports.useMemo(() => {
    return CATEGORIES.map((c) => ({
      category: c,
      items: products.filter((p) => p.category === c)
    }));
  }, [products]);
  if (!productsLoaded) return /* @__PURE__ */ jsxRuntimeExports.jsx(PageLoading, {});
  function handleDragStart(e, productId) {
    setDraggedProductId(productId);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", productId);
  }
  function handleDragEnd() {
    setDraggedProductId(null);
    setDragOverCategory(null);
  }
  function handleDragOver(e, category) {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setDragOverCategory(category);
  }
  function handleDragLeave(e, category) {
    const related = e.relatedTarget;
    const section = e.currentTarget;
    if (!section.contains(related)) {
      setDragOverCategory((prev) => prev === category ? null : prev);
    }
  }
  async function handleDrop(e, targetCategory) {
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
        quantity: product.quantity,
        serialNumber: product.serialNumber,
        brand: product.brand,
        category: targetCategory,
        description: product.description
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.18em] text-muted-foreground", children: "Inventaire" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-1 text-2xl sm:text-3xl font-semibold tracking-tight", children: "Catégories de stock" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Les produits sont répartis en trois sections de stock." })
    ] }),
    grouped.map(({
      category,
      items
    }) => {
      const isOver = dragOverCategory === category;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: `rounded-xl border shadow-sm overflow-hidden transition-colors ${isOver ? "border-secondary border-2 bg-secondary/5" : "border-border bg-card"} ${draggedProductId ? "min-h-[120px]" : ""}`, onDragOver: (e) => handleDragOver(e, category), onDragLeave: (e) => handleDragLeave(e, category), onDrop: (e) => handleDrop(e, category), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 border-b border-border px-5 py-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `flex h-9 w-9 items-center justify-center rounded-lg ${accents[category].bar} text-white`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Layers, { className: "h-4 w-4" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-semibold", children: category }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                items.length,
                " produit",
                items.length !== 1 ? "s" : "",
                " ·",
                " ",
                items.reduce((s, p) => s + p.quantity, 0),
                " en stock"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-xs font-medium uppercase tracking-wide ${accents[category].chip}`, children: category })
        ] }),
        items.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `px-5 py-10 text-center text-sm text-muted-foreground ${isOver ? "opacity-50" : ""}`, children: isOver ? "Déposer ici pour déplacer le produit" : "Aucun produit dans cette catégorie pour le moment." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-3", children: items.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { draggable: true, onDragStart: (e) => handleDragStart(e, p.id), onDragEnd: handleDragEnd, className: `group block rounded-lg border p-4 transition-colors ${draggedProductId === p.id ? "opacity-30 border-dashed border-muted-foreground" : "border-border bg-background hover:border-secondary/40 hover:bg-card"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/products/$id", params: {
          id: p.id
        }, className: "block", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground truncate group-hover:text-secondary", children: p.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                p.productType,
                " · ",
                p.brand
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center justify-between text-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-muted-foreground", children: p.serialNumber }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold tabular-nums text-foreground", children: [
              "Qté ",
              p.quantity
            ] })
          ] })
        ] }) }) }, p.id)) })
      ] }, category);
    })
  ] });
}
export {
  CategoriesPage as component
};
