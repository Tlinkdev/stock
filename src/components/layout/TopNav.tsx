import { Link, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { LayoutDashboard, Package, Layers, Settings, Menu, X, CreditCard, Backpack, Tags, Shapes, User, History, LogOut } from "lucide-react";
import { Brand } from "./Brand";
import { cn } from "@/lib/utils";
import { useSession, logout } from "@/store/authStore";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const links = [
  { to: "/", label: "Tableau de bord", icon: LayoutDashboard, exact: true },
  { to: "/products", label: "Produits", icon: Package, exact: false },
  { to: "/categories", label: "Catégories de stock", icon: Layers, exact: true },
  { to: "/product-types", label: "Types", icon: Shapes, exact: true },
  { to: "/brands", label: "Marques", icon: Tags, exact: true },
  { to: "/sim-cards", label: "Cartes SIM", icon: CreditCard, exact: true },
  { to: "/emergency-packs", label: "Packs de Secours", icon: Backpack, exact: true },
  { to: "/settings", label: "Paramètres", icon: Settings, exact: true },
] as const;

export function TopNav() {
  const [open, setOpen] = useState(false);
  const { user } = useSession();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await logout();
      router.navigate({ to: "/login" });
    } catch {
      setLoggingOut(false);
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="absolute inset-x-0 top-0 h-[3px] brand-gradient" />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Brand />

        <nav className="hidden xl:flex items-center gap-0.5">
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
          {user && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  aria-label="Menu utilisateur"
                  className="h-9 w-9 rounded-full brand-gradient text-white text-sm font-bold shadow-sm hover:opacity-90 transition-opacity"
                >
                  {user.email?.charAt(0).toUpperCase() ?? "?"}
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem asChild>
                  <Link to="/account" className="flex items-center gap-2 cursor-pointer">
                    <User className="h-4 w-4" />
                    Mon profil
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/settings" className="flex items-center gap-2 cursor-pointer">
                    <Settings className="h-4 w-4" />
                    Paramètres
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/history" className="flex items-center gap-2 cursor-pointer">
                    <History className="h-4 w-4" />
                    Historique
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} disabled={loggingOut} className="cursor-pointer">
                  <LogOut className="h-4 w-4 mr-2 text-destructive" />
                  Déconnecter
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Ouvrir/fermer le menu"
            className="xl:hidden inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-card text-foreground"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="xl:hidden border-t border-border bg-card">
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
