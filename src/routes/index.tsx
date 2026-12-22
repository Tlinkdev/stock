import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo } from "react";
import {
  type LucideIcon,
  Package,
  PhoneCall,
  Radio,
  Router,
  Wifi,
  Network,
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
import { useProducts, useProductTypes } from "@/store/productStore";
import { CATEGORIES } from "@/types/product";
import { StatCard } from "@/components/dashboard/StatCard";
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

const typeIcons: Record<string, LucideIcon> = {
  "Poste fixe": PhoneCall,
  DECT: Radio,
  "Mikrotik 4G": Wifi,
  "Routeur fibre": Router,
  Switch: Network,
};

function Dashboard() {
  const products = useProducts();
  const productTypes = useProductTypes();

  const stats = useMemo(() => {
    const byCategory = Object.fromEntries(
      CATEGORIES.map((c) => [c, products.filter((p) => p.category === c).length])
    ) as Record<(typeof CATEGORIES)[number], number>;
    const byType = Object.fromEntries(
      productTypes.map((t) => [t, products.filter((p) => p.productType === t).length])
    ) as Record<string, number>;
    const recent = [...products]
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, 5);
    return { byCategory, byType, recent };
  }, [products, productTypes]);

  const categoryData = CATEGORIES.map((c) => ({ name: c, value: stats.byCategory[c] }));
  const typeData = productTypes.map((t) => ({ name: t, count: stats.byType[t] }));
  const pieColors = ["#0070C0", "#00B050", "#60A5FA", "#86CFA0"];

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Vue d'ensemble</p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight">Tableau de bord</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Inventaire en direct des stocks SEWAN, Classique et de leurs versions reconditionnées.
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
        <StatCard label="Total marques" value={new Set(products.map(p => p.brand)).size} icon={Layers} accent="green" />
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
          {productTypes.map((t) => (
            <StatCard
              key={t}
              label={t}
              value={stats.byType[t]}
              icon={typeIcons[t] ?? Package}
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

      {/* Recent products */}
      <section>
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
