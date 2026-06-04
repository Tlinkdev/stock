import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { LayoutDashboard, Package, PlusCircle, Layers, Settings, UserCircle2, Menu, X } from "lucide-react";
import { Brand } from "./Brand";
import { cn } from "@/lib/utils";

const links = [
  { to: "/", label: "Tableau de bord", icon: LayoutDashboard, exact: true },
  { to: "/products", label: "Produits", icon: Package, exact: false },
  { to: "/products/new", label: "Ajouter un produit", icon: PlusCircle, exact: true },
  { to: "/categories", label: "Catégories de stock", icon: Layers, exact: true },
  { to: "/settings", label: "Paramètres", icon: Settings, exact: true },
] as const;

export function TopNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="absolute inset-x-0 top-0 h-[3px] brand-gradient" />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Brand />

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.exact }}
              className="group relative inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-foreground/70 transition-colors hover:text-foreground hover:bg-muted data-[status=active]:text-foreground data-[status=active]:bg-accent"
            >
              <l.icon className="h-4 w-4 opacity-70 group-data-[status=active]:opacity-100 group-data-[status=active]:text-primary" />
              {l.label}
              <span className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-primary opacity-0 transition-opacity group-data-[status=active]:opacity-100" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Compte"
            className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-foreground/70 transition-colors hover:text-foreground hover:border-secondary/50"
          >
            <UserCircle2 className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Ouvrir/fermer le menu"
            className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-card text-foreground"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-card">
          <nav className="mx-auto max-w-7xl px-4 py-2 sm:px-6 flex flex-col">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                activeOptions={{ exact: l.exact }}
                onClick={() => setOpen(false)}
                className={cn(
                  "inline-flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-foreground/75",
                  "data-[status=active]:bg-accent data-[status=active]:text-foreground"
                )}
              >
                <l.icon className="h-4 w-4 text-primary" />
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
