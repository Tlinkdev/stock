import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo } from "react";
import {
  Package,
  Boxes,
  PhoneCall,
  Radio,
  Router,
  Wifi,
  Network,
  AlertTriangle,
  Layers,
  PlusCircle,
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { useProducts } from "@/store/productStore";
import { CATEGORIES, PRODUCT_TYPES } from "@/types/product";
import { StatCard } from "@/components/dashboard/StatCard";
import { StatusBadge } from "@/components/products/StatusBadge";
import { CategoryBadge } from "@/components/products/CategoryBadge";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tableau de bord — T-Link Stock Manager" },
      { name: "description", content: "Aperçu en temps réel du stock télécom et réseau T-Link." },
    ],
  }),
  component: Dashboard,
});

const typeIcons = {
  "Poste fixe": PhoneCall,
  DECT: Radio,
  "Mikrotik 4G": Wifi,
  "Routeur fibre": Router,
  Switch: Network,
} as const;

function Dashboard() {
  const products = useProducts();

  const stats = useMemo(() => {
    const totalQty = products.reduce((s, p) => s + p.quantity, 0);
    const byCategory = Object.fromEntries(
      CATEGORIES.map((c) => [c, products.filter((p) => p.category === c).length])
    ) as Record<(typeof CATEGORIES)[number], number>;
    const byType = Object.fromEntries(
      PRODUCT_TYPES.map((t) => [t, products.filter((p) => p.productType === t).length])
    ) as Record<(typeof PRODUCT_TYPES)[number], number>;
    const low = products.filter((p) => p.status !== "Available");
    const recent = [...products]
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, 5);
    return { totalQty, byCategory, byType, low, recent };
  }, [products]);

  const categoryData = CATEGORIES.map((c) => ({ name: c, value: stats.byCategory[c] }));
  const typeData = PRODUCT_TYPES.map((t) => ({ name: t, count: stats.byType[t] }));
  const pieColors = ["#0070C0", "#00B050", "#9CA3AF"];

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Vue d'ensemble</p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight">Tableau de bord</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Inventaire en direct des stocks SEWAN, Classique et Reconditionné.
          </p>
        </div>
        <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Link to="/products/new">
            <PlusCircle className="h-4 w-4" />
            Ajouter un produit
          </Link>
        </Button>
      </header>

      {/* Top stats */}
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total produits" value={products.length} icon={Package} accent="blue" />
        <StatCard label="Quantité totale en stock" value={stats.totalQty} icon={Boxes} accent="green" />
        <StatCard
          label="Alertes stock faible"
          value={products.filter((p) => p.status === "Low stock").length}
          icon={AlertTriangle}
          accent="amber"
        />
        <StatCard
          label="Rupture de stock"
          value={products.filter((p) => p.status === "Out of stock").length}
          icon={AlertTriangle}
          accent="muted"
        />
      </section>

      {/* By category */}
      <section>
        <h2 className="text-sm font-semibold text-foreground/80 mb-3">Par catégorie de stock</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {CATEGORIES.map((c, i) => (
            <StatCard
              key={c}
              label={c}
              value={stats.byCategory[c]}
              icon={Layers}
              accent={i === 0 ? "blue" : i === 1 ? "green" : "muted"}
              hint="produits"
            />
          ))}
        </div>
      </section>

      {/* By product type */}
      <section>
        <h2 className="text-sm font-semibold text-foreground/80 mb-3">Par type de produit</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {PRODUCT_TYPES.map((t) => (
            <StatCard
              key={t}
              label={t}
              value={stats.byType[t]}
              icon={typeIcons[t]}
              accent="blue"
              hint="produits"
            />
          ))}
        </div>
      </section>

      {/* Charts */}
      <section className="grid gap-4 lg:grid-cols-2">
        <ChartCard title="Répartition du stock par catégorie">
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={categoryData}
                dataKey="value"
                nameKey="name"
                outerRadius={90}
                innerRadius={50}
                paddingAngle={2}
              >
                {categoryData.map((_, i) => (
                  <Cell key={i} fill={pieColors[i % pieColors.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "#fff",
                  border: "1px solid #e0e0e0",
                  borderRadius: 8,
                  fontSize: 12,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap justify-center gap-4 text-xs text-muted-foreground">
            {categoryData.map((d, i) => (
              <span key={d.name} className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full" style={{ background: pieColors[i] }} />
                {d.name} ({d.value})
              </span>
            ))}
          </div>
        </ChartCard>

        <ChartCard title="Produits par type">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={typeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#eef2f6" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#6b7280" }} interval={0} angle={-12} textAnchor="end" height={50} />
              <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: "#6b7280" }} />
              <Tooltip
                contentStyle={{
                  background: "#fff",
                  border: "1px solid #e0e0e0",
                  borderRadius: 8,
                  fontSize: 12,
                }}
                cursor={{ fill: "rgba(0,112,192,0.06)" }}
              />
              <Bar dataKey="count" fill="#0070C0" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </section>

      {/* Low stock + Recent */}
      <section className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-card shadow-sm">
          <div className="flex items-center justify-between border-b border-border px-5 py-3">
            <h3 className="text-sm font-semibold">Alertes stock faible</h3>
            <Link to="/products" className="text-xs font-medium text-secondary hover:underline">
              Voir tout
            </Link>
          </div>
          <ul className="divide-y divide-border">
            {stats.low.length === 0 && (
              <li className="px-5 py-6 text-sm text-muted-foreground">Tous les produits sont bien approvisionnés.</li>
            )}
            {stats.low.slice(0, 6).map((p) => (
              <li key={p.id} className="flex items-center justify-between gap-3 px-5 py-3">
                <div className="min-w-0">
                  <Link
                    to="/products/$id"
                    params={{ id: p.id }}
                    className="font-medium text-foreground hover:text-secondary truncate block"
                  >
                    {p.name}
                  </Link>
                  <p className="text-xs text-muted-foreground">{p.productType} · {p.brand}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold tabular-nums">{p.quantity}</span>
                  <StatusBadge status={p.status} />
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-border bg-card shadow-sm">
          <div className="flex items-center justify-between border-b border-border px-5 py-3">
            <h3 className="text-sm font-semibold">Récemment ajoutés</h3>
            <Link to="/products" className="text-xs font-medium text-secondary hover:underline">
              Voir tout
            </Link>
          </div>
          <ul className="divide-y divide-border">
            {stats.recent.map((p) => (
              <li key={p.id} className="flex items-center justify-between gap-3 px-5 py-3">
                <div className="min-w-0">
                  <Link
                    to="/products/$id"
                    params={{ id: p.id }}
                    className="font-medium text-foreground hover:text-secondary truncate block"
                  >
                    {p.name}
                  </Link>
                  <p className="text-xs text-muted-foreground">
                    {new Date(p.createdAt).toLocaleDateString()} · {p.productType}
                  </p>
                </div>
                <CategoryBadge category={p.category} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-card shadow-sm p-5">
      <h3 className="text-sm font-semibold mb-4">{title}</h3>
      {children}
    </div>
  );
}
