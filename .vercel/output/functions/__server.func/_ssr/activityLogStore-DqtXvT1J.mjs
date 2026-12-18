import { r as reactExports } from "../_libs/react.mjs";
import { c as createSsrRpc } from "./createSsrRpc-BS_kOgc4.mjs";
import { c as createServerFn } from "./server-DtqMRH5k.mjs";
import "../_libs/seroval.mjs";
import { o as objectType, r as recordType, u as unionType, s as stringType, n as numberType, b as booleanType, a as nullType } from "../_libs/zod.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "node:stream";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
const logActivitySchema = objectType({
  userEmail: stringType(),
  actionType: stringType(),
  entityType: stringType(),
  entityId: stringType().optional(),
  entityName: stringType().optional(),
  details: recordType(unionType([stringType(), numberType(), booleanType(), nullType()])).optional()
});
const logActivity = createServerFn({
  method: "POST"
}).inputValidator(logActivitySchema).handler(createSsrRpc("a83b7ef0c61450f8719e7d7aca288efe9fb1ab3cc2c1b5ce9dca0a0f5cb17d7b"));
const listActivities = createServerFn({
  method: "GET"
}).handler(createSsrRpc("239a0e799990d903401c69d410ae63bd3b0be9371ce38002213a36e02bdb6234"));
let activityLogs = [];
let activityLogsLoaded = false;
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
  return activityLogs;
}
function subscribeLoading(cb) {
  loadingListeners.add(cb);
  return () => loadingListeners.delete(cb);
}
function getLoadingSnapshot() {
  return activityLogsLoaded;
}
if (typeof window !== "undefined") {
  listActivities().then((data) => {
    activityLogs = data;
    activityLogsLoaded = true;
    emit();
    emitLoading();
  }).catch((err) => {
    console.error("Erreur chargement historique:", err);
    activityLogsLoaded = true;
    emitLoading();
  });
}
function useActivityLogs() {
  return reactExports.useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
function useActivityLogsLoaded() {
  return reactExports.useSyncExternalStore(subscribeLoading, getLoadingSnapshot, getLoadingSnapshot);
}
async function logAction(actionType, entityType, entityId, entityName, details, userEmail) {
  try {
    let email = userEmail;
    if (!email) {
      try {
        const localRaw = localStorage.getItem("tlink_local_session");
        if (localRaw) {
          const local = JSON.parse(localRaw);
          email = local.email;
        }
      } catch {
      }
    }
    if (!email) {
      try {
        const { supabase } = await import("./router-CHncDDIO.mjs").then((n) => n.b);
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user?.email) {
          email = session.user.email;
        }
      } catch {
      }
    }
    if (!email) return;
    const log = await logActivity({
      data: {
        userEmail: email,
        actionType,
        entityType,
        entityId,
        entityName,
        details
      }
    });
    activityLogs = [log, ...activityLogs];
    emit();
  } catch (err) {
    console.error("Erreur lors de l'enregistrement de l'action:", err);
  }
}
export {
  logAction,
  useActivityLogs,
  useActivityLogsLoaded
};
