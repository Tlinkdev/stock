import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { User, Mail, LogOut, ArrowLeft } from "lucide-react";
import { useSession, logout } from "@/store/authStore";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export const Route = createFileRoute("/account")({
  head: () => ({
    meta: [
      { title: "Mon compte — T-Link Stock Manager" },
      { name: "description", content: "Gérer votre profil et vos informations de compte." },
    ],
  }),
  component: AccountPage,
});

function AccountPage() {
  const { user, loading } = useSession();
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

  if (loading) {
    return (
      <div className="max-w-lg mx-auto space-y-6">
        <div className="rounded-xl border border-border bg-card shadow-sm p-8 text-center">
          <div className="h-12 w-12 animate-pulse rounded-full bg-muted mx-auto" />
          <div className="mt-4 h-5 w-32 animate-pulse rounded bg-muted mx-auto" />
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-lg mx-auto space-y-6">
        <div className="rounded-xl border border-border bg-card shadow-sm p-8 text-center">
          <User className="h-10 w-10 mx-auto text-muted-foreground" />
          <h2 className="mt-4 text-lg font-semibold">Non connecté</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Vous devez être connecté pour accéder à cette page.
          </p>
          <Button asChild className="mt-6" onClick={() => router.navigate({ to: "/login" })}>
            <Link to="/login">Se connecter</Link>
          </Button>
        </div>
      </div>
    );
  }

  const initial = user.email?.charAt(0).toUpperCase() ?? "?";

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <header>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour au tableau de bord
        </Link>
        <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Profil</p>
        <h1 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight">Mon compte</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Vos informations personnelles et paramètres de connexion.
        </p>
      </header>

      <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
        <div className="p-6 sm:p-8 flex flex-col items-center text-center border-b border-border">
          <div className="h-16 w-16 rounded-full brand-gradient flex items-center justify-center text-white text-xl font-bold shadow-sm">
            {initial}
          </div>
          <h2 className="mt-4 text-lg font-semibold">{user.email}</h2>
          <p className="text-sm text-muted-foreground">
            Connecté depuis votre adresse email
          </p>
        </div>

        <div className="divide-y divide-border">
          <div className="flex items-center justify-between px-6 sm:px-8 py-4">
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Email</p>
                <p className="text-xs text-muted-foreground">{user.email}</p>
              </div>
            </div>
          </div>
          {user.created_at && (
            <div className="flex items-center justify-between px-6 sm:px-8 py-4">
              <div className="flex items-center gap-3">
                <User className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Membre depuis</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(user.created_at).toLocaleDateString("fr-FR", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="px-6 sm:px-8 py-4 border-t border-border">
          <Button
            variant="outline"
            className="w-full text-destructive border-destructive/30 hover:bg-destructive/10 hover:text-destructive"
            disabled={loggingOut}
            onClick={handleLogout}
          >
            <LogOut className="h-4 w-4 mr-2" />
            {loggingOut ? "Déconnexion…" : "Se déconnecter"}
          </Button>
        </div>
      </div>
    </div>
  );
}