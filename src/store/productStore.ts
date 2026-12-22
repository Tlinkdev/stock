import { useMemo, useSyncExternalStore } from "react";
import { PRODUCT_TYPES, type Product } from "@/types/product";
import { listProductTypes } from "@/lib/product-types";
import {
  listProducts as fetchProductsFromApi,
  createProduct as createProductApi,
  updateProduct as updateProductApi,
  deleteProduct as deleteProductApi,
  archiveProduct as archiveProductApi,
  unarchiveProduct as unarchiveProductApi,
  deleteProductsByBrand as deleteProductsByBrandApi,
  deleteAllProducts as deleteAllProductsApi,
} from "@/lib/api/products.functions";

let products: Product[] = [];
let productsLoaded = false;
const listeners = new Set<() => void>();
const loadingListeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

function emitLoading() {
  loadingListeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function getSnapshot() {
  return products;
}

function subscribeLoading(cb: () => void) {
  loadingListeners.add(cb);
  return () => loadingListeners.delete(cb);
}

function getLoadingSnapshot() {
  return productsLoaded;
}

// Charge les produits depuis Supabase au démarrage
if (typeof window !== "undefined") {
  fetchProductsFromApi()
    .then((data) => {
      products = data as Product[];
      productsLoaded = true;
      emit();
      emitLoading();
    })
    .catch((err) => {
      console.error("Erreur chargement produits depuis Supabase:", err);
      productsLoaded = true;
      emitLoading();
    });
}

export function useProducts(): Product[] {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

/** Types de base + types personnalisés déjà utilisés par des produits. */
export function useProductTypes(baseTypes: readonly string[] = PRODUCT_TYPES): string[] {
  const all = useProducts();
  return useMemo(() => listProductTypes(all, baseTypes), [all, baseTypes]);
}

export function useProductsLoaded(): boolean {
  return useSyncExternalStore(subscribeLoading, getLoadingSnapshot, getLoadingSnapshot);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export type ProductInput = Omit<
  Product,
  "id" | "createdAt" | "updatedAt" | "archived" | "packAssignment"
>;

export async function addProduct(input: ProductInput): Promise<Product> {
  const product = (await createProductApi({ data: input })) as Product;
  products = [product, ...products];
  emit();
  try {
    const { logAction } = await import("@/store/activityLogStore");
    logAction("product.create", "product", product.id, product.name);
  } catch { /* ignore */ }
  return product;
}

export async function updateProduct(
  id: string,
  input: ProductInput,
): Promise<Product | null> {
  const result = await updateProductApi({ data: { id, ...input } });
  if (!result) return null;
  const idx = products.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  const updated = result as Product;
  products = [...products.slice(0, idx), updated, ...products.slice(idx + 1)];
  emit();
  try {
    const { logAction } = await import("@/store/activityLogStore");
    logAction("product.update", "product", id, updated.name);
  } catch { /* ignore */ }
  return updated;
}

export async function deleteProduct(id: string): Promise<boolean> {
  const deleted = products.find((p) => p.id === id);
  await deleteProductApi({ data: { id } });
  const next = products.filter((p) => p.id !== id);
  if (next.length === products.length) return false;
  products = next;
  emit();
  try {
    const { logAction } = await import("@/store/activityLogStore");
    logAction("product.delete", "product", id, deleted?.name);
  } catch { /* ignore */ }
  return true;
}

// Re-fetch all products from the API (used after external mutations like distribution from packs)
export async function refreshProducts(): Promise<void> {
  try {
    const data = await fetchProductsFromApi();
    products = data as Product[];
    emit();
  } catch (err) {
    console.error("Erreur rafraîchissement produits:", err);
  }
}

export async function archiveProduct(id: string): Promise<Product | null> {
  const updated = (await archiveProductApi({ data: { id } })) as Product | null;
  if (!updated) return null;
  const idx = products.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  products = [...products.slice(0, idx), updated, ...products.slice(idx + 1)];
  emit();
  try {
    const { logAction } = await import("@/store/activityLogStore");
    logAction("product.archive", "product", id, updated.name);
  } catch { /* ignore */ }
  return updated;
}

export async function unarchiveProduct(id: string): Promise<Product | null> {
  const updated = (await unarchiveProductApi({ data: { id } })) as Product | null;
  if (!updated) return null;
  const idx = products.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  products = [...products.slice(0, idx), updated, ...products.slice(idx + 1)];
  emit();
  try {
    const { logAction } = await import("@/store/activityLogStore");
    logAction("product.unarchive", "product", id, updated.name);
  } catch { /* ignore */ }
  return updated;
}

export async function deleteAllProductsByBrand(brand: string): Promise<boolean> {
  await deleteProductsByBrandApi({ data: { brand } });
  const next = products.filter((p) => p.brand !== brand);
  if (next.length === products.length) return false;
  products = next;
  emit();
  return true;
}

export async function deleteAllProducts(): Promise<void> {
  await deleteAllProductsApi();
  products = [];
  emit();
}
