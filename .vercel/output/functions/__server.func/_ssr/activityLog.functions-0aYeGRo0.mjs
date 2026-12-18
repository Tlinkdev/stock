import { c as createServerRpc, g as getSupabaseServerClient } from "./client.server-Dvq-zt9s.mjs";
import { c as createServerFn } from "./server-DtqMRH5k.mjs";
import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import { o as objectType, r as recordType, u as unionType, s as stringType, n as numberType, b as booleanType, a as nullType } from "../_libs/zod.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
import "node:process";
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
function rowToActivityLog(row) {
  return {
    id: row.id,
    userEmail: row.user_email,
    actionType: row.action_type,
    entityType: row.entity_type,
    entityId: row.entity_id ?? void 0,
    entityName: row.entity_name ?? void 0,
    details: row.details ? row.details : void 0,
    createdAt: row.created_at
  };
}
const logActivity_createServerFn_handler = createServerRpc({
  id: "a83b7ef0c61450f8719e7d7aca288efe9fb1ab3cc2c1b5ce9dca0a0f5cb17d7b",
  name: "logActivity",
  filename: "src/lib/api/activityLog.functions.ts"
}, (opts) => logActivity.__executeServer(opts));
const logActivity = createServerFn({
  method: "POST"
}).inputValidator(logActivitySchema).handler(logActivity_createServerFn_handler, async ({
  data
}) => {
  const client = getSupabaseServerClient();
  const {
    data: row,
    error
  } = await client.from("activity_logs").insert({
    user_email: data.userEmail,
    action_type: data.actionType,
    entity_type: data.entityType,
    entity_id: data.entityId ?? null,
    entity_name: data.entityName ?? null,
    details: data.details ?? null
  }).select().single();
  if (error) throw new Error(`Failed to log activity: ${error.message}`);
  return rowToActivityLog(row);
});
const listActivities_createServerFn_handler = createServerRpc({
  id: "239a0e799990d903401c69d410ae63bd3b0be9371ce38002213a36e02bdb6234",
  name: "listActivities",
  filename: "src/lib/api/activityLog.functions.ts"
}, (opts) => listActivities.__executeServer(opts));
const listActivities = createServerFn({
  method: "GET"
}).handler(listActivities_createServerFn_handler, async () => {
  const client = getSupabaseServerClient();
  const {
    data: rows,
    error
  } = await client.from("activity_logs").select("*").order("created_at", {
    ascending: false
  }).limit(200);
  if (error) throw new Error(`Failed to list activities: ${error.message}`);
  return (rows ?? []).map(rowToActivityLog);
});
export {
  listActivities_createServerFn_handler,
  logActivity_createServerFn_handler
};
