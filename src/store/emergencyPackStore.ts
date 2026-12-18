import { useSyncExternalStore } from "react";
import type { EmergencyPack, EmergencyPackItem } from "@/types/emergencyPack";
import { refreshProducts as refreshProductList } from "@/store/productStore";
import {
  listEmergencyPacks as fetchPacksFromApi,
  createEmergencyPack as createApi,
  updateEmergencyPack as updateApi,
  deleteEmergencyPack as deleteApi,
  distributeProduct as distributeApi,
  addItemToPack as addItemApi,
} from "@/lib/api/emergencyPacks.functions";

let emergencyPacks: EmergencyPack[] = [];
let emergencyPacksLoaded = false;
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
  return emergencyPacks;
}

function subscribeLoading(cb: () => void) {
  loadingListeners.add(cb);
  return () => loadingListeners.delete(cb);
}

function getLoadingSnapshot() {
  return emergencyPacksLoaded;
}

if (typeof window !== "undefined") {
  fetchPacksFromApi()
    .then((data) => {
      emergencyPacks = data as unknown as EmergencyPack[];
      emergencyPacksLoaded = true;
      emit();
      emitLoading();
    })
    .catch((err) => {
      console.error("Erreur chargement packs de secours:", err);
      emergencyPacksLoaded = true;
      emitLoading();
    });
}

export function useEmergencyPacks(): EmergencyPack[] {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export function useEmergencyPacksLoaded(): boolean {
  return useSyncExternalStore(subscribeLoading, getLoadingSnapshot, getLoadingSnapshot);
}

export function getEmergencyPackById(id: string): EmergencyPack | undefined {
  return emergencyPacks.find((p) => p.id === id);
}

export interface CreatePackInput {
  salespersonEmail: string;
  salespersonName: string;
  totalPacks: number;
  notes?: string;
  items: {
    productType: string;
    productSerialNumber: string;
    productName?: string;
    quantity: number;
  }[];
}

export interface UpdatePackInput {
  salespersonEmail: string;
  salespersonName: string;
  totalPacks: number;
  notes?: string;
}

export async function addEmergencyPack(input: CreatePackInput): Promise<EmergencyPack> {
  const pack = (await createApi({ data: input })) as unknown as EmergencyPack;
  emergencyPacks = [pack, ...emergencyPacks];
  emit();
  try {
    const { logAction } = await import("@/store/activityLogStore");
    logAction("pack.create", "pack", pack.id, pack.salespersonName);
  } catch { /* ignore */ }
  return pack;
}

export async function editEmergencyPack(
  id: string,
  input: UpdatePackInput,
): Promise<EmergencyPack | null> {
  const result = await updateApi({ data: { id, ...input } });
  if (!result) return null;
  const idx = emergencyPacks.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  const updated = result as unknown as EmergencyPack;
  emergencyPacks = [
    ...emergencyPacks.slice(0, idx),
    updated,
    ...emergencyPacks.slice(idx + 1),
  ];
  emit();
  try {
    const { logAction } = await import("@/store/activityLogStore");
    logAction("pack.update", "pack", id, input.salespersonName);
  } catch { /* ignore */ }
  return updated;
}

export async function removeEmergencyPack(id: string): Promise<boolean> {
  const deleted = emergencyPacks.find((p) => p.id === id);
  await deleteApi({ data: { id } });
  const next = emergencyPacks.filter((p) => p.id !== id);
  if (next.length === emergencyPacks.length) return false;
  emergencyPacks = next;
  emit();
  try {
    const { logAction } = await import("@/store/activityLogStore");
    logAction("pack.delete", "pack", id, deleted?.salespersonName);
  } catch { /* ignore */ }
  return true;
}

export async function distributeProductFromPack(
  packId: string,
  packItemId: string,
  quantity: number,
): Promise<boolean> {
  const pack = emergencyPacks.find((p) => p.id === packId);
  const item = pack?.items.find((it) => it.id === packItemId);
  await distributeApi({ data: { packId, packItemId, quantity } });
  // Log the distribution action
  try {
    const { logAction } = await import("@/store/activityLogStore");
    logAction("pack.distribute", "pack", packId, pack?.salespersonName, {
      productSerialNumber: item?.productSerialNumber ?? "",
      productType: item?.productType ?? "",
      quantity,
    });
  } catch { /* ignore */ }
  // Refresh product list to pick up newly created / updated archived products
  await refreshProductList();
  // Update local state: decrement item quantity
  const packIdx = emergencyPacks.findIndex((p) => p.id === packId);
  if (packIdx !== -1) {
    const pack = emergencyPacks[packIdx];
    const updatedItems = pack.items.map((item) => {
      if (item.id === packItemId) {
        return { ...item, quantity: item.quantity - quantity };
      }
      return item;
    });
    emergencyPacks = [
      ...emergencyPacks.slice(0, packIdx),
      { ...pack, items: updatedItems },
      ...emergencyPacks.slice(packIdx + 1),
    ];
    emit();
  }
  return true;
}

export async function addItemToExistingPack(
  packId: string,
  productType: string,
  productSerialNumber: string,
  productName?: string,
): Promise<boolean> {
  const item = (await addItemApi({
    data: { packId, productType, productSerialNumber, productName },
  })) as unknown as EmergencyPackItem;

  const packIdx = emergencyPacks.findIndex((p) => p.id === packId);
  if (packIdx !== -1) {
    const pack = emergencyPacks[packIdx];
    emergencyPacks = [
      ...emergencyPacks.slice(0, packIdx),
      { ...pack, items: [...pack.items, item] },
      ...emergencyPacks.slice(packIdx + 1),
    ];
    emit();
  }
  try {
    const { logAction } = await import("@/store/activityLogStore");
    logAction("pack.add_item", "pack", packId, productName || productType, {
      productType,
      productSerialNumber,
    });
  } catch { /* ignore */ }
  return true;
}