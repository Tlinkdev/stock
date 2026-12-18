import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useProducts } from "./productStore-2SPH_Rzn.mjs";
import { C as CATEGORIES, P as PRODUCT_TYPES } from "./product-CzLKhpty.mjs";
import { B as Button, c as cn } from "./router-Yxk2pobE.mjs";
import { C as CategoryBadge } from "./CategoryBadge-zzODTM9T.mjs";
import "../_libs/seroval.mjs";
import "../_libs/sonner.mjs";
import { t as CirclePlus, P as Package, u as Boxes, v as TriangleAlert, b as Layers, N as Network, R as Router, W as Wifi, w as Radio, x as PhoneCall } from "../_libs/lucide-react.mjs";
import { R as ResponsiveContainer, P as PieChart, a as Pie, C as Cell, T as Tooltip, B as BarChart, b as CartesianGrid, X as XAxis, Y as YAxis, c as Bar } from "../_libs/recharts.mjs";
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
import "../_libs/lodash.mjs";
import "../_libs/tiny-invariant.mjs";
import "../_libs/react-is.mjs";
import "../_libs/d3-shape.mjs";
import "../_libs/d3-path.mjs";
import "../_libs/react-smooth.mjs";
import "../_libs/prop-types.mjs";
import "../_libs/fast-equals.mjs";
import "../_libs/victory-vendor.mjs";
import "../_libs/d3-scale.mjs";
import "../_libs/internmap.mjs";
import "../_libs/d3-array.mjs";
import "../_libs/d3-time-format.mjs";
import "../_libs/d3-time.mjs";
import "../_libs/d3-interpolate.mjs";
import "../_libs/d3-color.mjs";
import "../_libs/d3-format.mjs";
import "../_libs/recharts-scale.mjs";
import "../_libs/decimal.js-light.mjs";
import "../_libs/eventemitter3.mjs";
function StatCard({
  label,
  value,
  icon: Icon,
  accent = "blue",
  hint
}) {
  const accentClasses = {
    blue: "text-[color:var(--brand-blue)] bg-[color:var(--brand-blue)]/10",
    green: "text-[color:var(--brand-green)] bg-[color:var(--brand-green)]/10",
    amber: "text-warning bg-warning/10",
    muted: "text-muted-foreground bg-muted"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-border bg-card p-4 shadow-sm hover:shadow-md transition-shadow", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium uppercase tracking-wide text-muted-foreground truncate", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-2xl font-semibold text-foreground tabular-nums", children: value }),
      hint && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 text-xs text-muted-foreground", children: hint })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cn("flex h-10 w-10 items-center justify-center rounded-lg", accentClasses[accent]), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5" }) })
  ] }) });
}
function getStatus(quantity) {
  if (quantity <= 0) return "Out of stock";
  if (quantity <= 5) return "Low stock";
  return "Available";
}
const statusStyles = {
  Available: "bg-success/10 text-success border-success/20",
  "Low stock": "bg-warning/10 text-warning border-warning/30",
  "Out of stock": "bg-destructive/10 text-destructive border-destructive/20"
};
const statusLabels = {
  Available: "Disponible",
  "Low stock": "Stock faible",
  "Out of stock": "Rupture de stock"
};
function StatusBadge({
  quantity
}) {
  const status = getStatus(quantity);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium " + statusStyles[status], children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 rounded-full " + (status === "Available" ? "bg-success" : status === "Low stock" ? "bg-warning" : "bg-destructive") }),
    statusLabels[status]
  ] });
}
const typeIcons = {
  "Poste fixe": PhoneCall,
  DECT: Radio,
  "Mikrotik 4G": Wifi,
  "Routeur fibre": Router,
  Switch: Network
};
function Dashboard() {
  const products = useProducts();
  const stats = reactExports.useMemo(() => {
    const totalQty = products.reduce((s, p) => s + p.quantity, 0);
    const byCategory = Object.fromEntries(CATEGORIES.map((c) => [c, products.filter((p) => p.category === c).length]));
    const byType = Object.fromEntries(PRODUCT_TYPES.map((t) => [t, products.filter((p) => p.productType === t).length]));
    const low = products.filter((p) => getStatus(p.quantity) !== "Available");
    const recent = [...products].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5);
    return {
      totalQty,
      byCategory,
      byType,
      low,
      recent
    };
  }, [products]);
  const categoryData = CATEGORIES.map((c) => ({
    name: c,
    value: stats.byCategory[c]
  }));
  const typeData = PRODUCT_TYPES.map((t) => ({
    name: t,
    count: stats.byType[t]
  }));
  const pieColors = ["#0070C0", "#00B050", "#9CA3AF"];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "flex flex-wrap items-end justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.18em] text-muted-foreground", children: "Vue d'ensemble" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-1 text-2xl sm:text-3xl font-semibold tracking-tight", children: "Tableau de bord" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Inventaire en direct des stocks SEWAN, Classique et Reconditionné." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, className: "bg-primary text-primary-foreground hover:bg-primary/90", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/products/new", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "h-4 w-4" }),
        "Ajouter un produit"
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Total produits", value: products.length, icon: Package, accent: "blue" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Quantité totale en stock", value: stats.totalQty, icon: Boxes, accent: "green" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Alertes stock faible", value: products.filter((p) => getStatus(p.quantity) === "Low stock").length, icon: TriangleAlert, accent: "amber" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Rupture de stock", value: products.filter((p) => getStatus(p.quantity) === "Out of stock").length, icon: TriangleAlert, accent: "muted" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground/80 mb-3", children: "Par catégorie de stock" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-3 sm:grid-cols-3", children: CATEGORIES.map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: c, value: stats.byCategory[c], icon: Layers, accent: i === 0 ? "blue" : i === 1 ? "green" : "muted", hint: "produits" }, c)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground/80 mb-3", children: "Par type de produit" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-5", children: PRODUCT_TYPES.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: t, value: stats.byType[t], icon: typeIcons[t], accent: "blue", hint: "produits" }, t)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "grid gap-4 lg:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(ChartCard, { title: "Répartition du stock par catégorie", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 260, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(PieChart, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Pie, { data: categoryData, dataKey: "value", nameKey: "name", outerRadius: 90, innerRadius: 50, paddingAngle: 2, children: categoryData.map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Cell, { fill: pieColors[i % pieColors.length] }, i)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { contentStyle: {
            background: "#fff",
            border: "1px solid #e0e0e0",
            borderRadius: 8,
            fontSize: 12
          } })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap justify-center gap-4 text-xs text-muted-foreground", children: categoryData.map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2 w-2 rounded-full", style: {
            background: pieColors[i]
          } }),
          d.name,
          " (",
          d.value,
          ")"
        ] }, d.name)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ChartCard, { title: "Produits par type", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 260, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: typeData, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { strokeDasharray: "3 3", stroke: "#eef2f6", vertical: false }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { dataKey: "name", tick: {
          fontSize: 11,
          fill: "#6b7280"
        }, interval: 0, angle: -12, textAnchor: "end", height: 50 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { allowDecimals: false, tick: {
          fontSize: 11,
          fill: "#6b7280"
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { contentStyle: {
          background: "#fff",
          border: "1px solid #e0e0e0",
          borderRadius: 8,
          fontSize: 12
        }, cursor: {
          fill: "rgba(0,112,192,0.06)"
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "count", fill: "#0070C0", radius: [6, 6, 0, 0] })
      ] }) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "grid gap-4 lg:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card shadow-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-b border-border px-5 py-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold", children: "Alertes stock faible" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", className: "text-xs font-medium text-secondary hover:underline", children: "Voir tout" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "divide-y divide-border", children: [
          stats.low.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("li", { className: "px-5 py-6 text-sm text-muted-foreground", children: "Tous les produits sont bien approvisionnés." }),
          stats.low.slice(0, 6).map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center justify-between gap-3 px-5 py-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products/$id", params: {
                id: p.id
              }, className: "font-medium text-foreground hover:text-secondary truncate block", children: p.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                p.productType,
                " · ",
                p.brand
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold tabular-nums", children: p.quantity }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { quantity: p.quantity })
            ] })
          ] }, p.id))
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card shadow-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-b border-border px-5 py-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold", children: "Récemment ajoutés" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", className: "text-xs font-medium text-secondary hover:underline", children: "Voir tout" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "divide-y divide-border", children: stats.recent.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center justify-between gap-3 px-5 py-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products/$id", params: {
              id: p.id
            }, className: "font-medium text-foreground hover:text-secondary truncate block", children: p.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              new Date(p.createdAt).toLocaleDateString(),
              " · ",
              p.productType
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryBadge, { category: p.category })
        ] }, p.id)) })
      ] })
    ] })
  ] });
}
function ChartCard({
  title,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card shadow-sm p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold mb-4", children: title }),
    children
  ] });
}
export {
  Dashboard as component
};
