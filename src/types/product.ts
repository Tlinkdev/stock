export const PRODUCT_TYPES = [
  "Poste fixe",
  "DECT",
  "Mikrotik 4G",
  "Routeur fibre",
  "Switch",
] as const;

export type ProductType = (typeof PRODUCT_TYPES)[number];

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
