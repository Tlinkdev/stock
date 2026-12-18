import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { a as useProductsLoaded, u as useProducts } from "./productStore-BOFbqgqQ.mjs";
import { P as PageLoading } from "./router-CHncDDIO.mjs";
import "../_libs/seroval.mjs";
import "../_libs/sonner.mjs";
import { T as Tags, w as ArrowRight } from "../_libs/lucide-react.mjs";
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
const brandColors = [{
  bar: "bg-blue-600",
  chip: "text-blue-600"
}, {
  bar: "bg-emerald-600",
  chip: "text-emerald-600"
}, {
  bar: "bg-violet-600",
  chip: "text-violet-600"
}, {
  bar: "bg-amber-600",
  chip: "text-amber-600"
}, {
  bar: "bg-rose-600",
  chip: "text-rose-600"
}, {
  bar: "bg-cyan-600",
  chip: "text-cyan-600"
}, {
  bar: "bg-orange-600",
  chip: "text-orange-600"
}, {
  bar: "bg-teal-600",
  chip: "text-teal-600"
}, {
  bar: "bg-indigo-600",
  chip: "text-indigo-600"
}, {
  bar: "bg-pink-600",
  chip: "text-pink-600"
}];
function BrandsPage() {
  const productsLoaded = useProductsLoaded();
  const products = useProducts();
  const brands = reactExports.useMemo(() => {
    const map = /* @__PURE__ */ new Map();
    for (const p of products) {
      const list = map.get(p.brand) ?? [];
      list.push(p);
      map.set(p.brand, list);
    }
    return Array.from(map.entries()).map(([brand, items]) => ({
      brand,
      items
    })).sort((a, b) => a.brand.localeCompare(b.brand));
  }, [products]);
  if (!productsLoaded) return /* @__PURE__ */ jsxRuntimeExports.jsx(PageLoading, {});
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.18em] text-muted-foreground", children: "Inventaire" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-1 text-2xl sm:text-3xl font-semibold tracking-tight", children: "Marques" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-1", children: [
        brands.length,
        " marque",
        brands.length !== 1 ? "s" : "",
        " · ",
        products.length,
        " produit",
        products.length !== 1 ? "s" : ""
      ] })
    ] }),
    brands.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-border bg-card px-5 py-12 text-center text-sm text-muted-foreground", children: "Aucune marque enregistrée pour le moment." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3", children: brands.map(({
      brand,
      items
    }, i) => {
      const color = brandColors[i % brandColors.length];
      const activeCount = items.filter((p) => !p.archived).length;
      const archivedCount = items.filter((p) => p.archived).length;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card shadow-sm overflow-hidden hover:shadow-md transition-shadow", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/brands/$brand", params: {
          brand
        }, className: "flex items-center gap-3 border-b border-border px-5 py-4 hover:bg-muted/30 transition-colors", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `flex h-9 w-9 items-center justify-center rounded-lg ${color.bar} text-white`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Tags, { className: "h-4 w-4" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-semibold truncate", children: brand }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              items.length,
              " produit",
              items.length !== 1 ? "s" : "",
              activeCount > 0 && ` · ${activeCount} en stock`,
              archivedCount > 0 && ` · ${archivedCount} envoyé${archivedCount > 1 ? "s" : ""}`
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4 text-muted-foreground shrink-0" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "divide-y divide-border", children: items.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("li", { className: "px-5 py-6 text-sm text-muted-foreground text-center", children: "Aucun produit dans cette marque." }) : items.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/products/$id", params: {
          id: p.id
        }, className: "flex items-center justify-between gap-3 px-5 py-3 hover:bg-muted/30 transition-colors", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: p.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              p.productType,
              " · ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: p.serialNumber })
            ] })
          ] }),
          p.archived ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 inline-flex items-center rounded-full border border-amber-300 bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700 dark:border-amber-600 dark:bg-amber-950 dark:text-amber-300", children: "Envoyé" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 inline-flex items-center rounded-full border border-green-300 bg-green-50 px-2 py-0.5 text-xs font-medium text-green-700 dark:border-green-600 dark:bg-green-950 dark:text-green-300", children: "En stock" })
        ] }) }, p.id)) })
      ] }, brand);
    }) })
  ] });
}
export {
  BrandsPage as component
};
