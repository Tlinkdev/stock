import { useSyncExternalStore } from "react";
import type { ActivityLog, ActionType, DetailsValue } from "@/types/activityLog";
import {
  logActivity as logActivityApi,
  listActivities as fetchActivitiesFromApi,
} from "@/lib/api/activityLog.functions";

let activityLogs: ActivityLog[] = [];
let activityLogsLoaded = false;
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
  return activityLogs;
}

function subscribeLoading(cb: () => void) {
  loadingListeners.add(cb);
  return () => loadingListeners.delete(cb);
}

function getLoadingSnapshot() {
  return activityLogsLoaded;
}

// Load activities from Supabase on startup
if (typeof window !== "undefined") {
  fetchActivitiesFromApi()
    .then((data) => {
      activityLogs = data as ActivityLog[];
      activityLogsLoaded = true;
      emit();
      emitLoading();
    })
    .catch((err) => {
      console.error("Erreur chargement historique:", err);
      activityLogsLoaded = true;
      emitLoading();
    });
}

export function useActivityLogs(): ActivityLog[] {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export function useActivityLogsLoaded(): boolean {
  return useSyncExternalStore(subscribeLoading, getLoadingSnapshot, getLoadingSnapshot);
}

export async function logAction(
  actionType: ActionType,
  entityType: string,
  entityId?: string,
  entityName?: string,
  details?: Record<string, DetailsValue>,
  userEmail?: string,
): Promise<void> {
  try {
    // Try to get user email from localStorage (local session) or from Supabase
    let email = userEmail;
    if (!email) {
      try {
        const localRaw = localStorage.getItem("tlink_local_session");
        if (localRaw) {
          const local = JSON.parse(localRaw);
          email = local.email;
        }
      } catch {
        // ignore
      }
    }
    if (!email) {
      // Try to get from supabase session
      try {
        const { supabase } = await import("@/lib/supabase/client");
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user?.email) {
          email = session.user.email;
        }
      } catch {
        // ignore
      }
    }
    if (!email) return; // can't log without user email

    const log = (await logActivityApi({
      data: {
        userEmail: email,
        actionType,
        entityType,
        entityId,
        entityName,
        details,
      },
    })) as ActivityLog;

    activityLogs = [log, ...activityLogs];
    emit();
  } catch (err) {
    console.error("Erreur lors de l'enregistrement de l'action:", err);
  }
}