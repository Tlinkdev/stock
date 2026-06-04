import type { Status } from "@/types/product";

export const LOW_STOCK_THRESHOLD = 3;

export function deriveStatus(quantity: number): Status {
  if (quantity <= 0) return "Out of stock";
  if (quantity <= LOW_STOCK_THRESHOLD) return "Low stock";
  return "Available";
}
