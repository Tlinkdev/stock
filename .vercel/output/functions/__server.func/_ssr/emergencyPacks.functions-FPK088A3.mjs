import { c as createServerRpc, g as getSupabaseServerClient } from "./client.server-Dvq-zt9s.mjs";
import { c as createServerFn } from "./server-DtqMRH5k.mjs";
import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import { o as objectType, c as arrayType, n as numberType, s as stringType } from "../_libs/zod.mjs";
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
const packInputSchema = objectType({
  salespersonEmail: stringType().email("Email invalide"),
  salespersonName: stringType().min(1, "Nom obligatoire"),
  totalPacks: numberType().int().min(1, "Au moins 1 pack"),
  notes: stringType().optional(),
  items: arrayType(objectType({
    productType: stringType().min(1, "Type de produit obligatoire"),
    productSerialNumber: stringType().min(1, "Numéro de série obligatoire"),
    productName: stringType().optional(),
    quantity: numberType().int().min(1, "Au moins 1")
  })).min(0)
});
const distributeSchema = objectType({
  packId: stringType().min(1),
  packItemId: stringType().min(1),
  quantity: numberType().int().min(1, "Quantité doit être >= 1")
});
const packIdSchema = objectType({
  id: stringType().min(1)
});
const updatePackSchema = objectType({
  id: stringType().min(1),
  salespersonEmail: stringType().email("Email invalide"),
  salespersonName: stringType().min(1, "Nom obligatoire"),
  totalPacks: numberType().int().min(1, "Au moins 1 pack"),
  notes: stringType().optional()
});
function rowToPack(row) {
  return {
    id: row.id,
    salespersonEmail: row.salesperson_email,
    salespersonName: row.salesperson_name,
    totalPacks: row.total_packs,
    notes: row.notes ?? void 0,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}
function rowToPackItem(row) {
  return {
    id: row.id,
    packId: row.pack_id,
    productType: row.product_type,
    productSerialNumber: row.product_serial_number,
    productName: row.product_name ?? void 0,
    quantity: row.quantity,
    createdAt: row.created_at
  };
}
function rowToDistribution(row) {
  return {
    id: row.id,
    packId: row.pack_id,
    packItemId: row.pack_item_id ?? void 0,
    productName: row.product_name ?? void 0,
    productType: row.product_type,
    productSerialNumber: row.product_serial_number,
    quantity: row.quantity,
    distributedAt: row.distributed_at
  };
}
const listEmergencyPacks_createServerFn_handler = createServerRpc({
  id: "464771766c7b9d1710d9ae8268959d21b62f98c28402a71b891fbcc1c1992ffb",
  name: "listEmergencyPacks",
  filename: "src/lib/api/emergencyPacks.functions.ts"
}, (opts) => listEmergencyPacks.__executeServer(opts));
const listEmergencyPacks = createServerFn({
  method: "GET"
}).handler(listEmergencyPacks_createServerFn_handler, async () => {
  const client = getSupabaseServerClient();
  const {
    data: packRows,
    error: packError
  } = await client.from("emergency_packs").select("*").order("created_at", {
    ascending: false
  });
  if (packError) throw new Error(`Erreur chargement packs: ${packError.message}`);
  if (!packRows?.length) return [];
  const packIds = packRows.map((p) => p.id);
  const {
    data: itemRows,
    error: itemError
  } = await client.from("emergency_pack_items").select("*").in("pack_id", packIds).order("created_at", {
    ascending: false
  });
  if (itemError) throw new Error(`Erreur chargement articles: ${itemError.message}`);
  return packRows.map((packRow) => {
    const items = (itemRows ?? []).filter((ir) => ir.pack_id === packRow.id).map(rowToPackItem);
    return {
      ...rowToPack(packRow),
      items
    };
  });
});
const getEmergencyPack_createServerFn_handler = createServerRpc({
  id: "20805ede25496961ef80627753dd1a0c8044b9dced70581b1023dcfa5a0c057d",
  name: "getEmergencyPack",
  filename: "src/lib/api/emergencyPacks.functions.ts"
}, (opts) => getEmergencyPack.__executeServer(opts));
const getEmergencyPack = createServerFn({
  method: "GET"
}).inputValidator(packIdSchema).handler(getEmergencyPack_createServerFn_handler, async ({
  data
}) => {
  const client = getSupabaseServerClient();
  const {
    data: packRow,
    error: packError
  } = await client.from("emergency_packs").select("*").eq("id", data.id).single();
  if (packError) {
    if (packError.code === "PGRST116") return null;
    throw new Error(`Erreur récupération pack: ${packError.message}`);
  }
  const {
    data: itemRows
  } = await client.from("emergency_pack_items").select("*").eq("pack_id", data.id).order("created_at", {
    ascending: false
  });
  const {
    data: distributionRows
  } = await client.from("emergency_pack_distributions").select("*").eq("pack_id", data.id).order("distributed_at", {
    ascending: false
  });
  return {
    ...rowToPack(packRow),
    items: (itemRows ?? []).map(rowToPackItem),
    distributions: (distributionRows ?? []).map(rowToDistribution)
  };
});
const createEmergencyPack_createServerFn_handler = createServerRpc({
  id: "7ebd35a18df43275fc7dbbe1e160f597425ed3fefb9300ef3e3791f78f6af1e7",
  name: "createEmergencyPack",
  filename: "src/lib/api/emergencyPacks.functions.ts"
}, (opts) => createEmergencyPack.__executeServer(opts));
const createEmergencyPack = createServerFn({
  method: "POST"
}).inputValidator(packInputSchema).handler(createEmergencyPack_createServerFn_handler, async ({
  data
}) => {
  const client = getSupabaseServerClient();
  const {
    data: packRow,
    error: packError
  } = await client.from("emergency_packs").insert({
    salesperson_email: data.salespersonEmail,
    salesperson_name: data.salespersonName,
    total_packs: data.totalPacks,
    notes: data.notes ?? null
  }).select().single();
  if (packError) throw new Error(`Erreur création pack: ${packError.message}`);
  let itemRows = [];
  if (data.items.length > 0) {
    const itemsToInsert = data.items.map((item) => ({
      pack_id: packRow.id,
      product_type: item.productType,
      product_serial_number: item.productSerialNumber,
      product_name: item.productName ?? null,
      quantity: item.quantity
    }));
    const result = await client.from("emergency_pack_items").insert(itemsToInsert).select();
    if (result.error) throw new Error(`Erreur création articles: ${result.error.message}`);
    itemRows = result.data;
  }
  return {
    ...rowToPack(packRow),
    items: (itemRows ?? []).map(rowToPackItem)
  };
});
const updateEmergencyPack_createServerFn_handler = createServerRpc({
  id: "f3141e9e61bb8c98f7728f499885dcb7ff65f306223cc21d8ff2b9b8c6439243",
  name: "updateEmergencyPack",
  filename: "src/lib/api/emergencyPacks.functions.ts"
}, (opts) => updateEmergencyPack.__executeServer(opts));
const updateEmergencyPack = createServerFn({
  method: "POST"
}).inputValidator(updatePackSchema).handler(updateEmergencyPack_createServerFn_handler, async ({
  data
}) => {
  const client = getSupabaseServerClient();
  const {
    data: packRow,
    error: packError
  } = await client.from("emergency_packs").update({
    salesperson_email: data.salespersonEmail,
    salesperson_name: data.salespersonName,
    total_packs: data.totalPacks,
    notes: data.notes ?? null,
    updated_at: (/* @__PURE__ */ new Date()).toISOString()
  }).eq("id", data.id).select().single();
  if (packError) throw new Error(`Erreur mise à jour pack: ${packError.message}`);
  const {
    data: itemRows
  } = await client.from("emergency_pack_items").select("*").eq("pack_id", data.id);
  return {
    ...rowToPack(packRow),
    items: (itemRows ?? []).map(rowToPackItem)
  };
});
const addItemSchema = objectType({
  packId: stringType().min(1),
  productType: stringType().min(1, "Type de produit obligatoire"),
  productSerialNumber: stringType().min(1, "Numéro de série obligatoire"),
  productName: stringType().optional()
});
const addItemToPack_createServerFn_handler = createServerRpc({
  id: "d10e1219f3921152553acec908b9e5fdd6798e007bf8284e393ccde96a9b6b6c",
  name: "addItemToPack",
  filename: "src/lib/api/emergencyPacks.functions.ts"
}, (opts) => addItemToPack.__executeServer(opts));
const addItemToPack = createServerFn({
  method: "POST"
}).inputValidator(addItemSchema).handler(addItemToPack_createServerFn_handler, async ({
  data
}) => {
  const client = getSupabaseServerClient();
  const {
    data: itemRow,
    error
  } = await client.from("emergency_pack_items").insert({
    pack_id: data.packId,
    product_type: data.productType,
    product_serial_number: data.productSerialNumber,
    product_name: data.productName ?? null,
    quantity: 1
  }).select().single();
  if (error) throw new Error(`Erreur ajout article: ${error.message}`);
  return rowToPackItem(itemRow);
});
const deleteEmergencyPack_createServerFn_handler = createServerRpc({
  id: "96af753e2fb010e496e7845cb2a75e2db0906840f958dbfce86b4d4c2ed56d0b",
  name: "deleteEmergencyPack",
  filename: "src/lib/api/emergencyPacks.functions.ts"
}, (opts) => deleteEmergencyPack.__executeServer(opts));
const deleteEmergencyPack = createServerFn({
  method: "POST"
}).inputValidator(packIdSchema).handler(deleteEmergencyPack_createServerFn_handler, async ({
  data
}) => {
  const client = getSupabaseServerClient();
  const {
    error
  } = await client.from("emergency_packs").delete().eq("id", data.id);
  if (error) throw new Error(`Erreur suppression pack: ${error.message}`);
  return {
    success: true
  };
});
const distributeProduct_createServerFn_handler = createServerRpc({
  id: "478b1f3e3aafacebcf9d84fe923b52764808dc312581abe008488035a3ee82cb",
  name: "distributeProduct",
  filename: "src/lib/api/emergencyPacks.functions.ts"
}, (opts) => distributeProduct.__executeServer(opts));
const distributeProduct = createServerFn({
  method: "POST"
}).inputValidator(distributeSchema).handler(distributeProduct_createServerFn_handler, async ({
  data
}) => {
  const client = getSupabaseServerClient();
  const {
    data: packItem,
    error: itemError
  } = await client.from("emergency_pack_items").select("*").eq("id", data.packItemId).single();
  if (itemError || !packItem) {
    throw new Error("Article de pack introuvable");
  }
  if (packItem.quantity < data.quantity) {
    throw new Error(`Quantité insuffisante dans le pack. Disponible: ${packItem.quantity}, Demandé: ${data.quantity}`);
  }
  const {
    error: distError
  } = await client.from("emergency_pack_distributions").insert({
    pack_id: data.packId,
    pack_item_id: data.packItemId,
    product_name: packItem.product_name,
    product_type: packItem.product_type,
    product_serial_number: packItem.product_serial_number,
    quantity: data.quantity
  });
  if (distError) throw new Error(`Erreur enregistrement distribution: ${distError.message}`);
  const newItemQty = packItem.quantity - data.quantity;
  const {
    error: updateItemError
  } = await client.from("emergency_pack_items").update({
    quantity: newItemQty
  }).eq("id", data.packItemId);
  if (updateItemError) throw new Error(`Erreur mise à jour article: ${updateItemError.message}`);
  const {
    data: existing,
    error: prodError
  } = await client.from("products").select("*").eq("serial_number", packItem.product_serial_number);
  if (prodError) throw new Error(`Erreur recherche produit: ${prodError.message}`);
  if (existing && existing.length > 0) {
    for (const product of existing) {
      await client.from("products").update({
        archived: true,
        updated_at: (/* @__PURE__ */ new Date()).toISOString()
      }).eq("id", product.id);
    }
  } else {
    await client.from("products").insert({
      name: packItem.product_name || packItem.product_type,
      product_type: packItem.product_type,
      quantity: 1,
      serial_number: packItem.product_serial_number,
      brand: "Distribué",
      category: "Classique",
      archived: true,
      description: "Créé automatiquement lors de la distribution depuis un pack de secours."
    });
  }
  return {
    success: true
  };
});
export {
  addItemToPack_createServerFn_handler,
  createEmergencyPack_createServerFn_handler,
  deleteEmergencyPack_createServerFn_handler,
  distributeProduct_createServerFn_handler,
  getEmergencyPack_createServerFn_handler,
  listEmergencyPacks_createServerFn_handler,
  updateEmergencyPack_createServerFn_handler
};
