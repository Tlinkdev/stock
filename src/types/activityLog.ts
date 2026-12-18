export type ActionType =
  | "product.create" | "product.update" | "product.delete"
  | "product.archive" | "product.unarchive"
  | "pack.create" | "pack.update" | "pack.delete"
  | "pack.add_item" | "pack.distribute"
  | "auth.login" | "auth.logout";

// Serializable key-value pairs for the details field
export type DetailsValue = string | number | boolean | null;

export interface ActivityLog {
  id: string;
  userEmail: string;
  actionType: ActionType;
  entityType: string;
  entityId?: string;
  entityName?: string;
  details?: Record<string, DetailsValue>;
  createdAt: string;
}