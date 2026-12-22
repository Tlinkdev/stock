import type { Product } from "@/types/product";

export const PRODUCT_TYPE_MAX_LENGTH = 60;

const compare = new Intl.Collator("fr", { sensitivity: "base", numeric: true }).compare;

/** Types de base, suivis des types personnalisés déjà utilisés par des produits (ordre alphabétique). */
export function listProductTypes(
  products: readonly Pick<Product, "productType">[],
  baseTypes: readonly string[],
): string[] {
  const base = new Set(baseTypes);
  const custom = new Set(products.map((p) => p.productType).filter((t) => t && !base.has(t)));
  return [...base, ...[...custom].sort(compare)];
}

/**
 * Nettoie la saisie et réutilise le type existant s'il ne diffère que par la casse
 * ou les accents, pour éviter les doublons du genre « Switch » / « switch ».
 */
export function resolveProductType(input: string, existingTypes: readonly string[]): string {
  const cleaned = input.trim().replace(/\s+/g, " ");
  return existingTypes.find((t) => compare(t, cleaned) === 0) ?? cleaned;
}

export type ProductTypeSort = "name-asc" | "name-desc" | "count-desc" | "count-asc";

export function groupProductsByType<T extends Pick<Product, "productType">>(
  products: readonly T[],
  types: readonly string[],
  sort: ProductTypeSort,
): { type: string; items: T[] }[] {
  const groups = types.map((type) => ({
    type,
    items: products.filter((p) => p.productType === type),
  }));
  const [key, dir] = sort.split("-");
  const sign = dir === "asc" ? 1 : -1;
  return groups.sort(
    (a, b) =>
      (key === "count"
        ? sign * (a.items.length - b.items.length)
        : sign * compare(a.type, b.type)) || compare(a.type, b.type),
  );
}
