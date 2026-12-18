import { c as createServerRpc, g as getSupabaseServerClient } from "./client.server-BMlsEflq.mjs";
import { c as createServerFn } from "./server-DFBbliVd.mjs";
import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import { o as objectType, n as numberType, e as enumType, s as stringType } from "../_libs/zod.mjs";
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
const OPERATORS = ["Orange", "SFR", "Bouygues"];
const simCardInputSchema = objectType({
  operator: enumType(OPERATORS, {
    message: "L'opérateur est obligatoire"
  }),
  quantity: numberType().int().min(0, "La quantité ne peut pas être négative")
});
const simCardIdSchema = objectType({
  id: stringType().min(1)
});
function rowToSimCard(row) {
  return {
    id: row.id,
    operator: row.operator,
    quantity: row.quantity,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}
const listSimCards_createServerFn_handler = createServerRpc({
  id: "abb61c9be9a9c9e3a3ced6ff12b912e3a6d42dea24556e96f10d69bc6a182100",
  name: "listSimCards",
  filename: "src/lib/api/simCards.functions.ts"
}, (opts) => listSimCards.__executeServer(opts));
const listSimCards = createServerFn({
  method: "GET"
}).handler(listSimCards_createServerFn_handler, async () => {
  const client = getSupabaseServerClient();
  const {
    data: rows,
    error
  } = await client.from("sim_cards").select("*").order("created_at", {
    ascending: false
  });
  if (error) throw new Error(`Erreur chargement SIM: ${error.message}`);
  return (rows ?? []).map(rowToSimCard);
});
const getSimCard_createServerFn_handler = createServerRpc({
  id: "186eb10666cc725b70e673b6a114d0faf1ecb95b98e26b21efe6822b32c2661c",
  name: "getSimCard",
  filename: "src/lib/api/simCards.functions.ts"
}, (opts) => getSimCard.__executeServer(opts));
const getSimCard = createServerFn({
  method: "GET"
}).inputValidator(simCardIdSchema).handler(getSimCard_createServerFn_handler, async ({
  data
}) => {
  const client = getSupabaseServerClient();
  const {
    data: row,
    error
  } = await client.from("sim_cards").select("*").eq("id", data.id).single();
  if (error) {
    if (error.code === "PGRST116") return null;
    throw new Error(`Erreur récupération SIM: ${error.message}`);
  }
  return rowToSimCard(row);
});
const createSimCard_createServerFn_handler = createServerRpc({
  id: "51ea57da72eff97380690315196e2fdf35b3f78ec656afe7b8fd706209987ba5",
  name: "createSimCard",
  filename: "src/lib/api/simCards.functions.ts"
}, (opts) => createSimCard.__executeServer(opts));
const createSimCard = createServerFn({
  method: "POST"
}).inputValidator(simCardInputSchema).handler(createSimCard_createServerFn_handler, async ({
  data
}) => {
  const client = getSupabaseServerClient();
  const {
    data: row,
    error
  } = await client.from("sim_cards").insert({
    operator: data.operator,
    quantity: data.quantity
  }).select().single();
  if (error) throw new Error(`Erreur création SIM: ${error.message}`);
  return rowToSimCard(row);
});
const updateSimCard_createServerFn_handler = createServerRpc({
  id: "684abe50953d004e45451f2c81a02c23626f64af7f92500f20456363d4e10440",
  name: "updateSimCard",
  filename: "src/lib/api/simCards.functions.ts"
}, (opts) => updateSimCard.__executeServer(opts));
const updateSimCard = createServerFn({
  method: "POST"
}).inputValidator(objectType({
  id: stringType().min(1),
  ...simCardInputSchema.shape
})).handler(updateSimCard_createServerFn_handler, async ({
  data
}) => {
  const client = getSupabaseServerClient();
  const {
    data: row,
    error
  } = await client.from("sim_cards").update({
    operator: data.operator,
    quantity: data.quantity,
    updated_at: (/* @__PURE__ */ new Date()).toISOString()
  }).eq("id", data.id).select().single();
  if (error) throw new Error(`Erreur mise à jour SIM: ${error.message}`);
  return rowToSimCard(row);
});
const deleteSimCard_createServerFn_handler = createServerRpc({
  id: "63e2934689044b856b43ebc9d62b5f1012919c96bdf6c432c131bbb98afd27df",
  name: "deleteSimCard",
  filename: "src/lib/api/simCards.functions.ts"
}, (opts) => deleteSimCard.__executeServer(opts));
const deleteSimCard = createServerFn({
  method: "POST"
}).inputValidator(simCardIdSchema).handler(deleteSimCard_createServerFn_handler, async ({
  data
}) => {
  const client = getSupabaseServerClient();
  const {
    error
  } = await client.from("sim_cards").delete().eq("id", data.id);
  if (error) throw new Error(`Erreur suppression SIM: ${error.message}`);
  return {
    success: true
  };
});
export {
  createSimCard_createServerFn_handler,
  deleteSimCard_createServerFn_handler,
  getSimCard_createServerFn_handler,
  listSimCards_createServerFn_handler,
  updateSimCard_createServerFn_handler
};
