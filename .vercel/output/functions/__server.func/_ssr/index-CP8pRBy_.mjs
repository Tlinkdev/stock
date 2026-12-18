import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { t as toPng } from "../_libs/html-to-image.mjs";
import { s as supabase, B as Button, c as cn } from "./router-tdLLcAk3.mjs";
import { a as useProducts, b as updateProduct } from "./productStore-BrxhzpLM.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { C as CATEGORIES, P as PRODUCT_TYPES } from "./product-CzLKhpty.mjs";
import { C as CategoryBadge } from "./CategoryBadge-K5mRMYU0.mjs";
import "../_libs/seroval.mjs";
import { o as CirclePlus, P as Package, B as Boxes, b as Layers, N as Network, R as Router, W as Wifi, p as Radio, q as PhoneCall, D as Download, r as Minus, s as Database, t as WifiOff } from "../_libs/lucide-react.mjs";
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
import "./createSsrRpc-uyaS7Ylb.mjs";
import "./server-DFBbliVd.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "../_libs/zod.mjs";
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
const typeIcons = {
  "Poste fixe": PhoneCall,
  DECT: Radio,
  "Mikrotik 4G": Wifi,
  "Routeur fibre": Router,
  Switch: Network
};
function Dashboard() {
  const products = useProducts();
  const [dbOnline, setDbOnline] = reactExports.useState(null);
  reactExports.useEffect(() => {
    (async () => {
      try {
        await supabase.from("products").select("*", {
          count: "exact",
          head: true
        }).limit(1);
        setDbOnline(true);
      } catch {
        setDbOnline(false);
      }
    })();
  }, []);
  const [decrementing, setDecrementing] = reactExports.useState(/* @__PURE__ */ new Set());
  const handleDecrement = reactExports.useCallback(async (product) => {
    if (product.quantity <= 0) {
      toast.error("Ce produit a déjà une quantité nulle");
      return;
    }
    setDecrementing((prev) => new Set(prev).add(product.id));
    try {
      await updateProduct(product.id, {
        name: product.name,
        productType: product.productType,
        quantity: product.quantity - 1,
        serialNumber: product.serialNumber,
        brand: product.brand,
        category: product.category,
        description: product.description,
        archived: product.archived
      });
      toast.success(`Quantité de "${product.name}" diminuée à ${product.quantity - 1}`);
    } catch {
      toast.error(`Erreur lors de la mise à jour de "${product.name}"`);
    } finally {
      setDecrementing((prev) => {
        const next = new Set(prev);
        next.delete(product.id);
        return next;
      });
    }
  }, []);
  const stats = reactExports.useMemo(() => {
    const totalQty = products.reduce((s, p) => s + p.quantity, 0);
    const byCategory = Object.fromEntries(CATEGORIES.map((c) => [c, products.filter((p) => p.category === c).length]));
    const byType = Object.fromEntries(PRODUCT_TYPES.map((t) => [t, products.filter((p) => p.productType === t).length]));
    const recent = [...products].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5);
    return {
      totalQty,
      byCategory,
      byType,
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
  const categoryChartRef = reactExports.useRef(null);
  const typeChartRef = reactExports.useRef(null);
  const downloadChart = reactExports.useCallback(async (ref, filename) => {
    if (!ref.current) return;
    try {
      const dataUrl = await toPng(ref.current, {
        backgroundColor: "#fff"
      });
      const link = document.createElement("a");
      link.download = filename;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Erreur lors du téléchargement du graphique:", err);
    }
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "flex flex-wrap items-end justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.18em] text-muted-foreground", children: "Vue d'ensemble" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-1 text-2xl sm:text-3xl font-semibold tracking-tight", children: "Tableau de bord" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, className: "bg-primary text-primary-foreground hover:bg-primary/90", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/products/new", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "h-4 w-4" }),
          "Ajouter un produit"
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Total produits", value: products.length, icon: Package, accent: "blue" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Quantité totale en stock", value: stats.totalQty, icon: Boxes, accent: "green" })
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
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card shadow-sm p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold", children: "Répartition du stock par catégorie" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "ghost", size: "icon", className: "h-7 w-7 text-muted-foreground hover:text-foreground", onClick: () => downloadChart(categoryChartRef, "repartition-par-categorie.png"), "aria-label": "Télécharger le graphique", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-4 w-4" }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: categoryChartRef, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 260, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(PieChart, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Pie, { data: categoryData, dataKey: "value", nameKey: "name", outerRadius: 90, innerRadius: 50, paddingAngle: 2, children: categoryData.map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Cell, { fill: pieColors[i % pieColors.length] }, i)) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { contentStyle: {
                background: "#fff",
                border: "1px solid #e0e0e0",
                borderRadius: 8,
                fontSize: 12
              } })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap justify-center gap-4 text-xs text-muted-foreground mt-2", children: categoryData.map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2 w-2 rounded-full", style: {
                background: pieColors[i]
              } }),
              d.name,
              " (",
              d.value,
              ")"
            ] }, d.name)) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card shadow-sm p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold", children: "Produits par type" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "ghost", size: "icon", className: "h-7 w-7 text-muted-foreground hover:text-foreground", onClick: () => downloadChart(typeChartRef, "produits-par-type.png"), "aria-label": "Télécharger le graphique", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-4 w-4" }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: typeChartRef, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 260, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: typeData, children: [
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
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "grid gap-4 lg:grid-cols-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card shadow-sm", children: [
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
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm tabular-nums text-muted-foreground", children: [
              "Qté: ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: p.quantity })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: decrementing.has(p.id) || p.quantity <= 0, onClick: () => handleDecrement(p), className: "inline-flex items-center justify-center h-7 w-7 rounded-md border border-border text-muted-foreground hover:bg-accent hover:text-foreground disabled:opacity-30 disabled:pointer-events-none transition-colors", "aria-label": `Diminuer la quantité de ${p.name}`, children: decrementing.has(p.id) ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "h-3.5 w-3.5" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryBadge, { category: p.category })
          ] })
        ] }, p.id)) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed bottom-4 right-4 z-50 overflow-hidden rounded-xl border border-white/20 bg-gray-900/80 backdrop-blur-2xl px-4 py-3 shadow-[0_0_30px_rgba(0,0,0,0.4)] before:pointer-events-none before:absolute before:inset-0 before:bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(255,255,255,0.04)_2px,rgba(255,255,255,0.04)_4px)]", children: dbOnline === null ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative flex h-3 w-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-yellow-400/60" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative inline-flex h-3 w-3 rounded-full bg-yellow-400 shadow-[0_0_12px_rgba(250,204,21,0.8)]" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[11px] tracking-[0.15em] text-yellow-300 uppercase", children: "Connexion..." })
    ] }) : dbOnline ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative flex h-3 w-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative inline-flex h-3 w-3 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)]" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Database, { className: "h-4 w-4 text-emerald-400 drop-shadow-[0_0_6px_rgba(52,211,153,0.6)]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs tracking-[0.15em] text-emerald-300 uppercase font-semibold", children: "Base active" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative flex h-3 w-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400/60" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative inline-flex h-3 w-3 rounded-full bg-red-400 shadow-[0_0_12px_rgba(248,113,113,0.8)]" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(WifiOff, { className: "h-4 w-4 text-red-400 drop-shadow-[0_0_6px_rgba(248,113,113,0.6)]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs tracking-[0.15em] text-red-300 uppercase font-semibold", children: "Base hors-ligne" })
    ] }) })
  ] });
}
export {
  Dashboard as component
};
