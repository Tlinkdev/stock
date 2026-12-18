import { r as reactExports } from "../_libs/react.mjs";
import { c as createSsrRpc } from "./createSsrRpc-BS_kOgc4.mjs";
import { c as createServerFn } from "./server-DtqMRH5k.mjs";
import { o as objectType, s as stringType } from "../_libs/zod.mjs";
const productInputSchema = objectType({
  name: stringType().min(1, "Name is required"),
  productType: stringType().min(1),
  serialNumber: stringType().min(1, "Serial number is required"),
  brand: stringType().min(1, "Brand is required"),
  category: stringType().min(1),
  description: stringType().optional()
});
const productIdSchema = objectType({
  id: stringType().min(1)
});
const listQuerySchema = objectType({
  category: stringType().optional(),
  search: stringType().optional()
});
const brandSchema = objectType({
  brand: stringType().min(1)
});
const listProducts = createServerFn({
  method: "GET"
}).inputValidator(listQuerySchema.optional()).handler(createSsrRpc("6094b2cafcf406c337e5e918abc59ca2b06f075f98586d223a0cc2cb0590f388"));
createServerFn({
  method: "GET"
}).inputValidator(productIdSchema).handler(createSsrRpc("31f32b4e3f65ab107bed3691391ee883b9d742cab297f4a4873444d3cd0a54f5"));
const createProduct = createServerFn({
  method: "POST"
}).inputValidator(productInputSchema).handler(createSsrRpc("22f363afb5794fd57d830409c571dc42a759cc0b4afbf93fcda182f540ea461b"));
const updateProduct$1 = createServerFn({
  method: "POST"
}).inputValidator(objectType({
  id: stringType().min(1),
  ...productInputSchema.shape
})).handler(createSsrRpc("160ee85bb1a4d18b7dc177dce6c6728bb694fcc62416f16f2812db986f700760"));
const deleteProduct$1 = createServerFn({
  method: "POST"
}).inputValidator(productIdSchema).handler(createSsrRpc("8ddaff302de1989e77d0f71b6119c3b1509de5c90c94e8b2d9f71be3a6f6d161"));
const archiveProduct$1 = createServerFn({
  method: "POST"
}).inputValidator(productIdSchema).handler(createSsrRpc("b3a0966789d07ed91a73a68fde70c1007ac0d80f0bfb196e2a69019d75271fb6"));
const unarchiveProduct$1 = createServerFn({
  method: "POST"
}).inputValidator(productIdSchema).handler(createSsrRpc("7aa46ec36ca791634e0ce0fd949dc6783d68d91ecd5c4e6a9d5278ce5a03d61e"));
const deleteProductsByBrand = createServerFn({
  method: "POST"
}).inputValidator(brandSchema).handler(createSsrRpc("e2858b7ad3bffefab61ac3050b3d6e321056d2fffcbeef9dda4c06beecac1fc0"));
const deleteAllProducts$1 = createServerFn({
  method: "POST"
}).handler(createSsrRpc("69eee1a197157514a70cd8bd44cdd0544ac4ab0f2607fcb72a688c890a6f1ca8"));
let products = [];
let productsLoaded = false;
const listeners = /* @__PURE__ */ new Set();
const loadingListeners = /* @__PURE__ */ new Set();
function emit() {
  listeners.forEach((l) => l());
}
function emitLoading() {
  loadingListeners.forEach((l) => l());
}
function subscribe(cb) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}
function getSnapshot() {
  return products;
}
function subscribeLoading(cb) {
  loadingListeners.add(cb);
  return () => loadingListeners.delete(cb);
}
function getLoadingSnapshot() {
  return productsLoaded;
}
if (typeof window !== "undefined") {
  listProducts().then((data) => {
    products = data;
    productsLoaded = true;
    emit();
    emitLoading();
  }).catch((err) => {
    console.error("Erreur chargement produits depuis Supabase:", err);
    productsLoaded = true;
    emitLoading();
  });
}
function useProducts() {
  return reactExports.useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
function useProductsLoaded() {
  return reactExports.useSyncExternalStore(subscribeLoading, getLoadingSnapshot, getLoadingSnapshot);
}
async function addProduct(input) {
  const product = await createProduct({ data: input });
  products = [product, ...products];
  emit();
  try {
    const { logAction } = await import("./activityLogStore-DqtXvT1J.mjs");
    logAction("product.create", "product", product.id, product.name);
  } catch {
  }
  return product;
}
async function updateProduct(id, input) {
  const result = await updateProduct$1({ data: { id, ...input } });
  if (!result) return null;
  const idx = products.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  const updated = result;
  products = [...products.slice(0, idx), updated, ...products.slice(idx + 1)];
  emit();
  try {
    const { logAction } = await import("./activityLogStore-DqtXvT1J.mjs");
    logAction("product.update", "product", id, updated.name);
  } catch {
  }
  return updated;
}
async function deleteProduct(id) {
  const deleted = products.find((p) => p.id === id);
  await deleteProduct$1({ data: { id } });
  const next = products.filter((p) => p.id !== id);
  if (next.length === products.length) return false;
  products = next;
  emit();
  try {
    const { logAction } = await import("./activityLogStore-DqtXvT1J.mjs");
    logAction("product.delete", "product", id, deleted?.name);
  } catch {
  }
  return true;
}
async function refreshProducts() {
  try {
    const data = await listProducts();
    products = data;
    emit();
  } catch (err) {
    console.error("Erreur rafraîchissement produits:", err);
  }
}
async function archiveProduct(id) {
  const updated = await archiveProduct$1({ data: { id } });
  if (!updated) return null;
  const idx = products.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  products = [...products.slice(0, idx), updated, ...products.slice(idx + 1)];
  emit();
  try {
    const { logAction } = await import("./activityLogStore-DqtXvT1J.mjs");
    logAction("product.archive", "product", id, updated.name);
  } catch {
  }
  return updated;
}
async function unarchiveProduct(id) {
  const updated = await unarchiveProduct$1({ data: { id } });
  if (!updated) return null;
  const idx = products.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  products = [...products.slice(0, idx), updated, ...products.slice(idx + 1)];
  emit();
  try {
    const { logAction } = await import("./activityLogStore-DqtXvT1J.mjs");
    logAction("product.unarchive", "product", id, updated.name);
  } catch {
  }
  return updated;
}
async function deleteAllProductsByBrand(brand) {
  await deleteProductsByBrand({ data: { brand } });
  const next = products.filter((p) => p.brand !== brand);
  if (next.length === products.length) return false;
  products = next;
  emit();
  return true;
}
async function deleteAllProducts() {
  await deleteAllProducts$1();
  products = [];
  emit();
}
export {
  useProductsLoaded as a,
  updateProduct as b,
  deleteAllProductsByBrand as c,
  deleteAllProducts as d,
  deleteProduct as e,
  unarchiveProduct as f,
  archiveProduct as g,
  addProduct as h,
  refreshProducts as r,
  useProducts as u
};
