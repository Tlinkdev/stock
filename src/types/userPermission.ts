export type UserRole = "admin" | "user";

export interface UserPermission {
  id: string;
  email: string;
  role: UserRole;
  canManageProducts: boolean;
  canManageSimCards: boolean;
  canManageCategories: boolean;
  createdAt: string;
  updatedAt: string;
}

export type UserPermissionFormData = {
  email: string;
  canManageProducts: boolean;
  canManageSimCards: boolean;
  canManageCategories: boolean;
};

export const ADMIN_EMAIL = "k.tazir@tlinkoperateur.com";