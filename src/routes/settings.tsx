import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, type FormEvent } from "react";
import { Settings as SettingsIcon, UserPlus, Trash2, Shield, ShieldOff, Package, CreditCard, Layers, Loader2, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { useSession, isAdminEmail } from "@/store/authStore";
import { fetchAllUserPermissions, createUserPermission, deleteUserPermission, updateUserPermission } from "@/lib/api/userPermissions.functions";
import type { UserPermission, UserPermissionFormData } from "@/types/userPermission";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Paramètres — T-Link Stock Manager" },
      { name: "description", content: "Gestion des utilisateurs et permissions." },
    ],
  }),
  component: SettingsPage,
});

function SettingsPage() {
  const { user, loading: authLoading } = useSession();
  const [permissions, setPermissions] = useState<UserPermission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Nouvel utilisateur
  const [newEmail, setNewEmail] = useState("");
  const [newPermProducts, setNewPermProducts] = useState(false);
  const [newPermSims, setNewPermSims] = useState(false);
  const [newPermCategories, setNewPermCategories] = useState(false);
  const [creating, setCreating] = useState(false);

  // Suppression
  const [deleteTarget, setDeleteTarget] = useState<UserPermission | null>(null);
  const [deleting, setDeleting] = useState(false);

  const isAdmin = user ? isAdminEmail(user.email) : false;

  async function loadPermissions() {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchAllUserPermissions();
      setPermissions(data);
    } catch (err: any) {
      console.error("Failed to load permissions:", err);
      setError("Impossible de charger les utilisateurs. Vérifiez que la table stocks_user_permissions existe dans Supabase.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!authLoading && isAdmin) {
      loadPermissions();
    } else if (!authLoading) {
      setLoading(false);
    }
  }, [authLoading, isAdmin]);

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    if (!newEmail.trim()) return;

    const form: UserPermissionFormData = {
      email: newEmail.trim().toLowerCase(),
      canManageProducts: newPermProducts,
      canManageSimCards: newPermSims,
      canManageCategories: newPermCategories,
    };

    setCreating(true);
    try {
      await createUserPermission(form);
      toast.success(`Utilisateur ${form.email} créé avec succès`);
      setNewEmail("");
      setNewPermProducts(false);
      setNewPermSims(false);
      setNewPermCategories(false);
      await loadPermissions();
    } catch (err: any) {
      toast.error(err?.message || "Erreur lors de la création");
    } finally {
      setCreating(false);
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteUserPermission(deleteTarget.id);
      toast.success(`Utilisateur ${deleteTarget.email} supprimé`);
      setDeleteTarget(null);
      await loadPermissions();
    } catch (err: any) {
      toast.error(err?.message || "Erreur lors de la suppression");
    } finally {
      setDeleting(false);
    }
  }

  async function handleTogglePermission(id: string, field: keyof Pick<UserPermissionFormData, "canManageProducts" | "canManageSimCards" | "canManageCategories">) {
    const perm = permissions.find((p) => p.id === id);
    if (!perm) return;
    try {
      await updateUserPermission(id, { [field]: !perm[field] });
      await loadPermissions();
    } catch (err: any) {
      toast.error(err?.message || "Erreur");
    }
  }

  if (authLoading) {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="rounded-xl border border-border bg-card shadow-sm p-12 text-center">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground mx-auto" />
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <header>
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Workspace</p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight">Paramètres</h1>
        </header>
        <div className="rounded-xl border border-border bg-card shadow-sm p-8 text-center">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <ShieldOff className="h-5 w-5" />
          </span>
          <h2 className="mt-4 text-lg font-semibold">Accès restreint</h2>
          <p className="mt-1 text-sm text-muted-foreground max-w-md mx-auto">
            Seul l'administrateur principal (<strong>{isAdminEmail(null) ? "k.tazir@tlinkoperateur.com" : "k.tazir@tlinkoperateur.com"}</strong>) peut gérer les utilisateurs.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header>
        <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Administration</p>
        <h1 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight">Paramètres</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Gérez les utilisateurs et leurs permissions d'accès.
        </p>
      </header>

      {/* Section : Ajouter un utilisateur */}
      <section className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
        <div className="p-6 sm:p-8 border-b border-border">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full brand-gradient text-white">
              <UserPlus className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-semibold">Ajouter un utilisateur</h2>
              <p className="text-sm text-muted-foreground">
                Créez un accès pour un nouvel utilisateur en renseignant son email et ses permissions.
              </p>
            </div>
          </div>
        </div>
        <form onSubmit={handleCreate} className="p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email">Adresse email</Label>
            <Input
              id="email"
              type="email"
              placeholder="utilisateur@exemple.fr"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              required
              className="max-w-md"
            />
          </div>

          <div>
            <p className="text-sm font-medium mb-3">Permissions</p>
            <div className="flex flex-wrap gap-6">
              <label className="flex items-center gap-3 cursor-pointer">
                <Switch
                  checked={newPermProducts}
                  onCheckedChange={setNewPermProducts}
                />
                <div className="flex items-center gap-2">
                  <Package className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Gérer les produits</span>
                </div>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <Switch
                  checked={newPermSims}
                  onCheckedChange={setNewPermSims}
                />
                <div className="flex items-center gap-2">
                  <CreditCard className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Gérer les cartes SIM</span>
                </div>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <Switch
                  checked={newPermCategories}
                  onCheckedChange={setNewPermCategories}
                />
                <div className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Gérer les catégories</span>
                </div>
              </label>
            </div>
          </div>

          <Button type="submit" disabled={creating} className="bg-blue-600 hover:bg-blue-700 text-white">
            {creating ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Création...
              </>
            ) : (
              <>
                <UserPlus className="h-4 w-4 mr-2" />
                Créer l'utilisateur
              </>
            )}
          </Button>
        </form>
      </section>

      {/* Section : Liste des utilisateurs */}
      <section className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
        <div className="p-6 sm:p-8 border-b border-border">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full brand-gradient text-white">
              <Shield className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-semibold">Utilisateurs</h2>
              <p className="text-sm text-muted-foreground">
                Liste des utilisateurs et leurs permissions.
              </p>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="p-12 text-center">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground mx-auto" />
          </div>
        ) : error ? (
          <div className="p-8 text-center">
            <AlertCircle className="h-8 w-8 text-destructive mx-auto mb-3" />
            <p className="text-sm text-destructive">{error}</p>
            <p className="text-xs text-muted-foreground mt-2">
              Exécutez le script <code className="text-xs bg-muted px-1 py-0.5 rounded">scripts/migration-stocks-user-permissions.sql</code> dans le SQL Editor de Supabase.
            </p>
          </div>
        ) : permissions.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-sm text-muted-foreground">Aucun utilisateur trouvé.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Email</TableHead>
                  <TableHead>Rôle</TableHead>
                  <TableHead className="text-center">Produits</TableHead>
                  <TableHead className="text-center">Cartes SIM</TableHead>
                  <TableHead className="text-center">Catégories</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {permissions.map((perm) => (
                  <TableRow key={perm.id}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        {perm.email}
                        {perm.email.toLowerCase() === "k.tazir@tlinkoperateur.com" && (
                          <span className="inline-flex items-center rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider">
                            Admin
                          </span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-muted-foreground">
                        {perm.role === "admin" ? "Administrateur" : "Utilisateur"}
                      </span>
                    </TableCell>
                    <TableCell className="text-center">
                      <Switch
                        checked={perm.canManageProducts}
                        onCheckedChange={() => handleTogglePermission(perm.id, "canManageProducts")}
                        disabled={perm.email.toLowerCase() === "k.tazir@tlinkoperateur.com"}
                      />
                    </TableCell>
                    <TableCell className="text-center">
                      <Switch
                        checked={perm.canManageSimCards}
                        onCheckedChange={() => handleTogglePermission(perm.id, "canManageSimCards")}
                        disabled={perm.email.toLowerCase() === "k.tazir@tlinkoperateur.com"}
                      />
                    </TableCell>
                    <TableCell className="text-center">
                      <Switch
                        checked={perm.canManageCategories}
                        onCheckedChange={() => handleTogglePermission(perm.id, "canManageCategories")}
                        disabled={perm.email.toLowerCase() === "k.tazir@tlinkoperateur.com"}
                      />
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        disabled={perm.email.toLowerCase() === "k.tazir@tlinkoperateur.com"}
                        onClick={() => setDeleteTarget(perm)}
                        className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </section>

      {/* Dialog de confirmation de suppression */}
      <AlertDialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Supprimer l'utilisateur</AlertDialogTitle>
            <AlertDialogDescription>
              Êtes-vous sûr de vouloir supprimer l'accès de <strong>{deleteTarget?.email}</strong>&nbsp;? Cette action est irréversible.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleting}>Annuler</AlertDialogCancel>
            <AlertDialogAction
              disabled={deleting}
              onClick={(e) => {
                e.preventDefault();
                handleDelete();
              }}
              className="bg-destructive hover:bg-destructive/90"
            >
              {deleting ? "Suppression..." : "Supprimer"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}