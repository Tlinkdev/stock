export const PRODUCT_TYPES = [
  "Poste fixe",
  "DECT",
  "Mikrotik 4G",
  "Routeur fibre",
  "Switch",
] as const;

export type ProductType = (typeof PRODUCT_TYPES)[number];

export const CATEGORIES = ["SEWAN", "Classique", "Reconditionné"] as const;
export type Category = (typeof CATEGORIES)[number];

export type Status = "Available" | "Low stock" | "Out of stock";

export interface Product {
  id: string;
  name: string;
  productType: ProductType;
  quantity: number;
  serialNumber: string;
  brand: string;
  category: Category;
  status: Status;
  description?: string;
  createdAt: string;
  updatedAt: string;
}
