import { supabase } from "@/lib/supabase/client";
import type { UserPermissionRow, UserPermissionInsert, UserPermissionUpdate } from "@/lib/supabase/types";
import type { UserPermission, UserPermissionFormData } from "@/types/userPermission";

function mapRowToPermission(row: UserPermissionRow): UserPermission {
  return {
    id: row.id,
    email: row.email,
    role: row.role as UserPermission["role"],
    canManageProducts: row.can_manage_products,
    canManageSimCards: row.can_manage_sim_cards,
    canManageCategories: row.can_manage_categories,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function fetchAllUserPermissions(): Promise<UserPermission[]> {
  const { data, error } = await supabase
    .from("stocks_user_permissions")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data ?? []).map(mapRowToPermission);
}

export async function fetchUserPermissionByEmail(email: string): Promise<UserPermission | null> {
  const { data, error } = await supabase
    .from("stocks_user_permissions")
    .select("*")
    .eq("email", email)
    .maybeSingle();

  if (error) throw error;
  return data ? mapRowToPermission(data) : null;
}

export async function createUserPermission(form: UserPermissionFormData): Promise<UserPermission> {
  const insert: UserPermissionInsert = {
    email: form.email,
    role: "user",
    can_manage_products: form.canManageProducts,
    can_manage_sim_cards: form.canManageSimCards,
    can_manage_categories: form.canManageCategories,
  };

  const { data, error } = await supabase
    .from("stocks_user_permissions")
    .insert(insert)
    .select()
    .single();

  if (error) throw error;
  return mapRowToPermission(data);
}

export async function updateUserPermission(id: string, form: Partial<UserPermissionFormData>): Promise<UserPermission> {
  const update: UserPermissionUpdate = {};
  if (form.canManageProducts !== undefined) update.can_manage_products = form.canManageProducts;
  if (form.canManageSimCards !== undefined) update.can_manage_sim_cards = form.canManageSimCards;
  if (form.canManageCategories !== undefined) update.can_manage_categories = form.canManageCategories;

  const { data, error } = await supabase
    .from("stocks_user_permissions")
    .update(update)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return mapRowToPermission(data);
}

export async function deleteUserPermission(id: string): Promise<void> {
  const { error } = await supabase
    .from("stocks_user_permissions")
    .delete()
    .eq("id", id);

  if (error) throw error;
}