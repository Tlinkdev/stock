import { useSyncExternalStore } from "react";
import type { SimCard } from "@/types/simCard";
import {
  listSimCards as fetchFromApi,
  createSimCard as createApi,
  updateSimCard as updateApi,
  deleteSimCard as deleteApi,
} from "@/lib/api/simCards.functions";

let simCards: SimCard[] = [];
let simCardsLoaded = false;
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
  return simCards;
}

function subscribeLoading(cb: () => void) {
  loadingListeners.add(cb);
  return () => loadingListeners.delete(cb);
}

function getLoadingSnapshot() {
  return simCardsLoaded;
}

if (typeof window !== "undefined") {
  fetchFromApi()
    .then((data) => {
      simCards = data as SimCard[];
      simCardsLoaded = true;
      emit();
      emitLoading();
    })
    .catch((err) => {
      console.error("Erreur chargement cartes SIM:", err);
      simCardsLoaded = true;
      emitLoading();
    });
}

export function useSimCards(): SimCard[] {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export function useSimCardsLoaded(): boolean {
  return useSyncExternalStore(subscribeLoading, getLoadingSnapshot, getLoadingSnapshot);
}

export function getSimCardById(id: string): SimCard | undefined {
  return simCards.find((s) => s.id === id);
}

export type SimCardInput = Omit<
  SimCard,
  "id" | "createdAt" | "updatedAt"
>;

export async function addSimCard(input: SimCardInput): Promise<SimCard> {
  const card = (await createApi({ data: input })) as SimCard;
  simCards = [card, ...simCards];
  emit();
  return card;
}

export async function editSimCard(
  id: string,
  input: SimCardInput,
): Promise<SimCard | null> {
  const result = await updateApi({ data: { id, ...input } });
  if (!result) return null;
  const idx = simCards.findIndex((s) => s.id === id);
  if (idx === -1) return null;
  const updated = result as SimCard;
  simCards = [...simCards.slice(0, idx), updated, ...simCards.slice(idx + 1)];
  emit();
  return updated;
}

export async function removeSimCard(id: string): Promise<boolean> {
  await deleteApi({ data: { id } });
  const next = simCards.filter((s) => s.id !== id);
  if (next.length === simCards.length) return false;
  simCards = next;
  emit();
  return true;
}