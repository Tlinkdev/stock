import { useSyncExternalStore } from "react";
import type { Product } from "@/types/product";
import { mockProducts } from "@/data/mockProducts";
import { deriveStatus } from "@/utils/status";

let products: Product[] = [...mockProducts];
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function getSnapshot() {
  return products;
}

export function useProducts(): Product[] {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export type ProductInput = Omit<
  Product,
  "id" | "status" | "createdAt" | "updatedAt"
>;

export function addProduct(input: ProductInput): Product {
  const now = new Date().toISOString();
  const product: Product = {
    ...input,
    id: `p_${Date.now().toString(36)}`,
    status: deriveStatus(input.quantity),
    createdAt: now,
    updatedAt: now,
  };
  products = [product, ...products];
  emit();
  return product;
}

export function updateProduct(id: string, input: ProductInput): Product | null {
  const idx = products.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  const updated: Product = {
    ...products[idx],
    ...input,
    status: deriveStatus(input.quantity),
    updatedAt: new Date().toISOString(),
  };
  products = [...products.slice(0, idx), updated, ...products.slice(idx + 1)];
  emit();
  return updated;
}

export function deleteProduct(id: string): boolean {
  const next = products.filter((p) => p.id !== id);
  if (next.length === products.length) return false;
  products = next;
  emit();
  return true;
}
