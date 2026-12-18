import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { a as useProductsLoaded, u as useProducts, b as updateProduct } from "./productStore-BOFbqgqQ.mjs";
import { C as CATEGORIES } from "./product-ChWY0FRW.mjs";
import { P as PageLoading } from "./router-CHncDDIO.mjs";
import "../_libs/seroval.mjs";
import { b as Layers, w as ArrowRight } from "../_libs/lucide-react.mjs";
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
import "./createSsrRpc-BS_kOgc4.mjs";
import "./server-DtqMRH5k.mjs";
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
import "../_libs/radix-ui__react-dropdown-menu.mjs";
import "../_libs/radix-ui__primitive.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/radix-ui__react-context.mjs";
import "../_libs/@radix-ui/react-use-controllable-state+[...].mjs";
import "../_libs/@radix-ui/react-use-layout-effect+[...].mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/radix-ui__react-menu.mjs";
import "../_libs/radix-ui__react-collection.mjs";
import "../_libs/radix-ui__react-direction.mjs";
import "../_libs/@radix-ui/react-dismissable-layer+[...].mjs";
import "../_libs/@radix-ui/react-use-callback-ref+[...].mjs";
import "../_libs/@radix-ui/react-use-escape-keydown+[...].mjs";
import "../_libs/radix-ui__react-focus-guards.mjs";
import "../_libs/radix-ui__react-focus-scope.mjs";
import "../_libs/radix-ui__react-popper.mjs";
import "../_libs/floating-ui__react-dom.mjs";
import "../_libs/floating-ui__dom.mjs";
import "../_libs/floating-ui__core.mjs";
import "../_libs/floating-ui__utils.mjs";
import "../_libs/radix-ui__react-arrow.mjs";
import "../_libs/radix-ui__react-use-size.mjs";
import "../_libs/radix-ui__react-portal.mjs";
import "../_libs/radix-ui__react-presence.mjs";
import "../_libs/radix-ui__react-roving-focus.mjs";
import "../_libs/radix-ui__react-id.mjs";
import "../_libs/aria-hidden.mjs";
import "../_libs/react-remove-scroll.mjs";
import "../_libs/react-remove-scroll-bar.mjs";
import "../_libs/react-style-singleton.mjs";
import "../_libs/get-nonce.mjs";
import "../_libs/use-sidecar.mjs";
import "../_libs/use-callback-ref.mjs";
const accents = {
  SEWAN: {
    bar: "bg-[color:var(--brand-blue)]",
    chip: "text-[color:var(--brand-blue)]"
  },
  Classique: {
    bar: "bg-[color:var(--brand-green)]",
    chip: "text-[color:var(--brand-green)]"
  },
  "SEWAN reconditionné": {
    bar: "bg-[color:var(--brand-blue)]/70",
    chip: "text-[color:var(--brand-blue)]"
  },
  "Classique reconditionné": {
    bar: "bg-[color:var(--brand-green)]/70",
    chip: "text-[color:var(--brand-green)]"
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
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Les produits sont répartis en quatre sections de stock." })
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
                items.length !== 1 ? "s" : ""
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
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 text-xs", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-muted-foreground", children: p.serialNumber }) })
        ] }) }) }, p.id)) })
      ] }, category);
    })
  ] });
}
export {
  CategoriesPage as component
};
