export const PRODUCT_TYPES = [
  "Poste fixe",
  "DECT",
  "Mikrotik 4G",
  "Routeur fibre",
  "Switch",
] as const;

/** Types proposés pour les articles des packs de secours. */
export const PACK_ITEM_TYPES = [
  ...PRODUCT_TYPES,
  "SIM/4G",
  "Cordon",
  "Accessoire",
  "Autre",
] as const;

/** Texte libre : les utilisateurs peuvent créer d'autres types que ceux de base. */
export type ProductType = string;

export const CATEGORIES = [
  "SEWAN",
  "Classique",
  "SEWAN reconditionné",
  "Classique reconditionné",
] as const;
export type Category = (typeof CATEGORIES)[number];

export interface DistributionInfo {
  commercialName: string;
  commercialEmail: string;
  distributedAt: string;
  packId: string;
}

export interface PackAssignment {
  packId: string;
  salespersonName: string;
  salespersonEmail: string;
  assignedAt: string;
}

export interface Product {
  id: string;
  name: string;
  productType: ProductType;
  serialNumber: string;
  brand: string;
  category: Category;
  description?: string;
  archived: boolean;
  distributionInfo?: DistributionInfo;
  packAssignment?: PackAssignment;
  createdAt: string;
  updatedAt: string;
}
