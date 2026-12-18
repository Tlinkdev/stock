import { c as createServerRpc, g as getSupabaseServerClient } from "./client.server-Dvq-zt9s.mjs";
import { c as createServerFn } from "./server-DtqMRH5k.mjs";
import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import { o as objectType, s as stringType } from "../_libs/zod.mjs";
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
function rowToProduct(row) {
  return {
    id: row.id,
    name: row.name,
    productType: row.product_type,
    serialNumber: row.serial_number,
    brand: row.brand,
    category: row.category,
    description: row.description ?? void 0,
    archived: row.archived,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}
const listProducts_createServerFn_handler = createServerRpc({
  id: "6094b2cafcf406c337e5e918abc59ca2b06f075f98586d223a0cc2cb0590f388",
  name: "listProducts",
  filename: "src/lib/api/products.functions.ts"
}, (opts) => listProducts.__executeServer(opts));
const listProducts = createServerFn({
  method: "GET"
}).inputValidator(listQuerySchema.optional()).handler(listProducts_createServerFn_handler, async ({
  data
}) => {
  const client = getSupabaseServerClient();
  let query = client.from("products").select("*").order("created_at", {
    ascending: false
  });
  if (data?.category) {
    query = query.eq("category", data.category);
  }
  if (data?.search) {
    query = query.or(`name.ilike.%${data.search}%,serial_number.ilike.%${data.search}%,brand.ilike.%${data.search}%`);
  }
  const {
    data: rows,
    error
  } = await query;
  if (error) throw new Error(`Failed to fetch products: ${error.message}`);
  const {
    data: distRows
  } = await client.from("emergency_pack_distributions").select("*").order("distributed_at", {
    ascending: false
  });
  let packMap = /* @__PURE__ */ new Map();
  if (distRows && distRows.length > 0) {
    const packIds = [...new Set(distRows.map((d) => d.pack_id))];
    const {
      data: packs
    } = await client.from("emergency_packs").select("id, salesperson_name").in("id", packIds);
    if (packs) {
      for (const p of packs) {
        packMap.set(p.id, p);
      }
    }
  }
  const distMap = /* @__PURE__ */ new Map();
  if (distRows) {
    for (const d of distRows) {
      const key = d.product_serial_number;
      if (!distMap.has(key)) {
        const pack = packMap.get(d.pack_id);
        distMap.set(key, {
          commercialName: pack?.salesperson_name ?? "Inconnu",
          commercialEmail: "",
          distributedAt: d.distributed_at,
          packId: d.pack_id
        });
      }
    }
  }
  const {
    data: packItemRows
  } = await client.from("emergency_pack_items").select("pack_id, product_serial_number, created_at").order("created_at", {
    ascending: false
  });
  let packAssignmentPackMap = /* @__PURE__ */ new Map();
  const packAssignmentMap = /* @__PURE__ */ new Map();
  if (packItemRows && packItemRows.length > 0) {
    const packIds = [...new Set(packItemRows.map((d) => d.pack_id))];
    const {
      data: packs
    } = await client.from("emergency_packs").select("id, salesperson_name, salesperson_email").in("id", packIds);
    if (packs) {
      for (const p of packs) {
        packAssignmentPackMap.set(p.id, p);
      }
    }
    for (const item of packItemRows) {
      const key = item.product_serial_number;
      if (!packAssignmentMap.has(key)) {
        const pack = packAssignmentPackMap.get(item.pack_id);
        if (pack) {
          packAssignmentMap.set(key, {
            packId: item.pack_id,
            salespersonName: pack.salesperson_name,
            salespersonEmail: pack.salesperson_email,
            assignedAt: item.created_at
          });
        }
      }
    }
  }
  const products = (rows ?? []).map(rowToProduct);
  for (const product of products) {
    if (product.archived) {
      const dist = distMap.get(product.serialNumber);
      if (dist) {
        product.distributionInfo = dist;
      }
    } else {
      const packAssign = packAssignmentMap.get(product.serialNumber);
      if (packAssign) {
        product.packAssignment = packAssign;
      }
    }
  }
  return products;
});
const getProduct_createServerFn_handler = createServerRpc({
  id: "31f32b4e3f65ab107bed3691391ee883b9d742cab297f4a4873444d3cd0a54f5",
  name: "getProduct",
  filename: "src/lib/api/products.functions.ts"
}, (opts) => getProduct.__executeServer(opts));
const getProduct = createServerFn({
  method: "GET"
}).inputValidator(productIdSchema).handler(getProduct_createServerFn_handler, async ({
  data
}) => {
  const client = getSupabaseServerClient();
  const {
    data: row,
    error
  } = await client.from("products").select("*").eq("id", data.id).single();
  if (error) {
    if (error.code === "PGRST116") return null;
    throw new Error(`Failed to fetch product: ${error.message}`);
  }
  const product = rowToProduct(row);
  if (product.archived) {
    const {
      data: distRows
    } = await client.from("emergency_pack_distributions").select("*").eq("product_serial_number", product.serialNumber).order("distributed_at", {
      ascending: false
    }).limit(1);
    if (distRows && distRows.length > 0) {
      const d = distRows[0];
      const {
        data: pack
      } = await client.from("emergency_packs").select("salesperson_name").eq("id", d.pack_id).single();
      product.distributionInfo = {
        commercialName: pack?.salesperson_name ?? "Inconnu",
        commercialEmail: "",
        distributedAt: d.distributed_at,
        packId: d.pack_id
      };
    }
  }
  return product;
});
const createProduct_createServerFn_handler = createServerRpc({
  id: "22f363afb5794fd57d830409c571dc42a759cc0b4afbf93fcda182f540ea461b",
  name: "createProduct",
  filename: "src/lib/api/products.functions.ts"
}, (opts) => createProduct.__executeServer(opts));
const createProduct = createServerFn({
  method: "POST"
}).inputValidator(productInputSchema).handler(createProduct_createServerFn_handler, async ({
  data
}) => {
  const client = getSupabaseServerClient();
  const {
    data: row,
    error
  } = await client.from("products").insert({
    name: data.name,
    product_type: data.productType,
    quantity: 1,
    serial_number: data.serialNumber,
    brand: data.brand,
    category: data.category,
    description: data.description ?? null,
    archived: false
  }).select().single();
  if (error) throw new Error(`Failed to create product: ${error.message}`);
  return rowToProduct(row);
});
const updateProduct_createServerFn_handler = createServerRpc({
  id: "160ee85bb1a4d18b7dc177dce6c6728bb694fcc62416f16f2812db986f700760",
  name: "updateProduct",
  filename: "src/lib/api/products.functions.ts"
}, (opts) => updateProduct.__executeServer(opts));
const updateProduct = createServerFn({
  method: "POST"
}).inputValidator(objectType({
  id: stringType().min(1),
  ...productInputSchema.shape
})).handler(updateProduct_createServerFn_handler, async ({
  data
}) => {
  const client = getSupabaseServerClient();
  const {
    data: row,
    error
  } = await client.from("products").update({
    name: data.name,
    product_type: data.productType,
    serial_number: data.serialNumber,
    brand: data.brand,
    category: data.category,
    description: data.description ?? null,
    updated_at: (/* @__PURE__ */ new Date()).toISOString()
  }).eq("id", data.id).select().single();
  if (error) throw new Error(`Failed to update product: ${error.message}`);
  return rowToProduct(row);
});
const deleteProduct_createServerFn_handler = createServerRpc({
  id: "8ddaff302de1989e77d0f71b6119c3b1509de5c90c94e8b2d9f71be3a6f6d161",
  name: "deleteProduct",
  filename: "src/lib/api/products.functions.ts"
}, (opts) => deleteProduct.__executeServer(opts));
const deleteProduct = createServerFn({
  method: "POST"
}).inputValidator(productIdSchema).handler(deleteProduct_createServerFn_handler, async ({
  data
}) => {
  const client = getSupabaseServerClient();
  const {
    error
  } = await client.from("products").delete().eq("id", data.id);
  if (error) throw new Error(`Failed to delete product: ${error.message}`);
  return {
    success: true
  };
});
const archiveProduct_createServerFn_handler = createServerRpc({
  id: "b3a0966789d07ed91a73a68fde70c1007ac0d80f0bfb196e2a69019d75271fb6",
  name: "archiveProduct",
  filename: "src/lib/api/products.functions.ts"
}, (opts) => archiveProduct.__executeServer(opts));
const archiveProduct = createServerFn({
  method: "POST"
}).inputValidator(productIdSchema).handler(archiveProduct_createServerFn_handler, async ({
  data
}) => {
  const client = getSupabaseServerClient();
  const {
    data: row,
    error
  } = await client.from("products").update({
    archived: true,
    updated_at: (/* @__PURE__ */ new Date()).toISOString()
  }).eq("id", data.id).select().single();
  if (error) throw new Error(`Failed to archive product: ${error.message}`);
  return rowToProduct(row);
});
const unarchiveProduct_createServerFn_handler = createServerRpc({
  id: "7aa46ec36ca791634e0ce0fd949dc6783d68d91ecd5c4e6a9d5278ce5a03d61e",
  name: "unarchiveProduct",
  filename: "src/lib/api/products.functions.ts"
}, (opts) => unarchiveProduct.__executeServer(opts));
const unarchiveProduct = createServerFn({
  method: "POST"
}).inputValidator(productIdSchema).handler(unarchiveProduct_createServerFn_handler, async ({
  data
}) => {
  const client = getSupabaseServerClient();
  const {
    data: row,
    error
  } = await client.from("products").update({
    archived: false,
    updated_at: (/* @__PURE__ */ new Date()).toISOString()
  }).eq("id", data.id).select().single();
  if (error) throw new Error(`Failed to unarchive product: ${error.message}`);
  return rowToProduct(row);
});
const deleteProductsByBrand_createServerFn_handler = createServerRpc({
  id: "e2858b7ad3bffefab61ac3050b3d6e321056d2fffcbeef9dda4c06beecac1fc0",
  name: "deleteProductsByBrand",
  filename: "src/lib/api/products.functions.ts"
}, (opts) => deleteProductsByBrand.__executeServer(opts));
const deleteProductsByBrand = createServerFn({
  method: "POST"
}).inputValidator(brandSchema).handler(deleteProductsByBrand_createServerFn_handler, async ({
  data
}) => {
  const client = getSupabaseServerClient();
  const {
    error
  } = await client.from("products").delete().eq("brand", data.brand);
  if (error) throw new Error(`Failed to delete products by brand: ${error.message}`);
  return {
    success: true,
    brand: data.brand
  };
});
const deleteAllProducts_createServerFn_handler = createServerRpc({
  id: "69eee1a197157514a70cd8bd44cdd0544ac4ab0f2607fcb72a688c890a6f1ca8",
  name: "deleteAllProducts",
  filename: "src/lib/api/products.functions.ts"
}, (opts) => deleteAllProducts.__executeServer(opts));
const deleteAllProducts = createServerFn({
  method: "POST"
}).handler(deleteAllProducts_createServerFn_handler, async () => {
  const client = getSupabaseServerClient();
  const {
    error
  } = await client.from("products").delete().neq("id", "00000000-0000-0000-0000-000000000000");
  if (error) throw new Error(`Failed to delete all products: ${error.message}`);
  return {
    success: true
  };
});
export {
  archiveProduct_createServerFn_handler,
  createProduct_createServerFn_handler,
  deleteAllProducts_createServerFn_handler,
  deleteProduct_createServerFn_handler,
  deleteProductsByBrand_createServerFn_handler,
  getProduct_createServerFn_handler,
  listProducts_createServerFn_handler,
  unarchiveProduct_createServerFn_handler,
  updateProduct_createServerFn_handler
};
