import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { getSupabaseServerClient } from "../supabase/client.server";
import type { ProductRow } from "../supabase/types";
import type { DistributionInfo, PackAssignment } from "@/types/product";

// ─── Zod schemas ────────────────────────────────────────────────

const productInputSchema = z.object({
  name: z.string().min(1, "Name is required"),
  productType: z.string().min(1),
  serialNumber: z.string().min(1, "Serial number is required"),
  brand: z.string().min(1, "Brand is required"),
  category: z.string().min(1),
  description: z.string().optional(),
});

const productIdSchema = z.object({ id: z.string().min(1) });

const listQuerySchema = z.object({
  category: z.string().optional(),
  search: z.string().optional(),
});

const brandSchema = z.object({ brand: z.string().min(1) });

// ─── DB mapping helpers ─────────────────────────────────────────

function rowToProduct(row: ProductRow) {
  return {
    id: row.id,
    name: row.name,
    productType: row.product_type,
    serialNumber: row.serial_number,
    brand: row.brand,
    category: row.category,
    description: row.description ?? undefined,
    archived: row.archived,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

// ─── Server functions ───────────────────────────────────────────

export const listProducts = createServerFn({ method: "GET" })
  .inputValidator(listQuerySchema.optional())
  .handler(async ({ data }) => {
    const client = getSupabaseServerClient();
    let query = client.from("products").select("*").order("created_at", { ascending: false });

    if (data?.category) {
      query = query.eq("category", data.category);
    }
    if (data?.search) {
      query = query.or(
        `name.ilike.%${data.search}%,serial_number.ilike.%${data.search}%,brand.ilike.%${data.search}%`,
      );
    }

    const { data: rows, error } = await query;
    if (error) throw new Error(`Failed to fetch products: ${error.message}`);

    // Build a map of serial_number -> latest distribution info for archived products
    const { data: distRows } = await client
      .from("emergency_pack_distributions")
      .select("*")
      .order("distributed_at", { ascending: false });

    let packMap = new Map<string, { salesperson_name: string }>();
    if (distRows && distRows.length > 0) {
      const packIds = [...new Set(distRows.map((d: { pack_id: string }) => d.pack_id))];
      const { data: packs } = await client
        .from("emergency_packs")
        .select("id, salesperson_name")
        .in("id", packIds);
      if (packs) {
        for (const p of packs) {
          packMap.set(p.id, p);
        }
      }
    }

    const distMap = new Map<string, DistributionInfo>();
    if (distRows) {
      for (const d of distRows) {
        const key = d.product_serial_number;
        if (!distMap.has(key)) {
          const pack = packMap.get(d.pack_id);
          distMap.set(key, {
            commercialName: pack?.salesperson_name ?? "Inconnu",
            commercialEmail: "",
            distributedAt: d.distributed_at,
            packId: d.pack_id,
          });
        }
      }
    }

    // Build a map of serial_number -> pack assignment for non-archived products
    const { data: packItemRows } = await client
      .from("emergency_pack_items")
      .select("pack_id, product_serial_number, created_at")
      .order("created_at", { ascending: false });

    let packAssignmentPackMap = new Map<string, { salesperson_name: string; salesperson_email: string }>();
    const packAssignmentMap = new Map<string, PackAssignment>();
    if (packItemRows && packItemRows.length > 0) {
      const packIds = [...new Set(packItemRows.map((d: { pack_id: string }) => d.pack_id))];
      const { data: packs } = await client
        .from("emergency_packs")
        .select("id, salesperson_name, salesperson_email")
        .in("id", packIds);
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
              assignedAt: item.created_at,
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
          (product as { distributionInfo?: DistributionInfo }).distributionInfo = dist;
        }
      } else {
        const packAssign = packAssignmentMap.get(product.serialNumber);
        if (packAssign) {
          (product as { packAssignment?: PackAssignment }).packAssignment = packAssign;
        }
      }
    }
    return products;
  });

export const getProduct = createServerFn({ method: "GET" })
  .inputValidator(productIdSchema)
  .handler(async ({ data }) => {
    const client = getSupabaseServerClient();
    const { data: row, error } = await client
      .from("products")
      .select("*")
      .eq("id", data.id)
      .single();

    if (error) {
      if (error.code === "PGRST116") return null; // not found
      throw new Error(`Failed to fetch product: ${error.message}`);
    }
    const product = rowToProduct(row);

    // Look up distribution info if archived
    if (product.archived) {
      const { data: distRows } = await client
        .from("emergency_pack_distributions")
        .select("*")
        .eq("product_serial_number", product.serialNumber)
        .order("distributed_at", { ascending: false })
        .limit(1);

      if (distRows && distRows.length > 0) {
        const d = distRows[0];
        const { data: pack } = await client
          .from("emergency_packs")
          .select("salesperson_name")
          .eq("id", d.pack_id)
          .single();
        (product as { distributionInfo?: DistributionInfo }).distributionInfo = {
          commercialName: pack?.salesperson_name ?? "Inconnu",
          commercialEmail: "",
          distributedAt: d.distributed_at,
          packId: d.pack_id,
        };
      }
    }

    return product;
  });

export const createProduct = createServerFn({ method: "POST" })
  .inputValidator(productInputSchema)
  .handler(async ({ data }) => {
    const client = getSupabaseServerClient();
    const { data: row, error } = await client
      .from("products")
      .insert({
        name: data.name,
        product_type: data.productType,
        quantity: 1,
        serial_number: data.serialNumber,
        brand: data.brand,
        category: data.category,
        description: data.description ?? null,
        archived: false,
      })
      .select()
      .single();

    if (error) throw new Error(`Failed to create product: ${error.message}`);
    return rowToProduct(row);
  });

export const updateProduct = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      id: z.string().min(1),
      ...productInputSchema.shape,
    }),
  )
  .handler(async ({ data }) => {
    const client = getSupabaseServerClient();
    const { data: row, error } = await client
      .from("products")
      .update({
        name: data.name,
        product_type: data.productType,
        serial_number: data.serialNumber,
        brand: data.brand,
        category: data.category,
        description: data.description ?? null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", data.id)
      .select()
      .single();

    if (error) throw new Error(`Failed to update product: ${error.message}`);
    return rowToProduct(row);
  });

export const deleteProduct = createServerFn({ method: "POST" })
  .inputValidator(productIdSchema)
  .handler(async ({ data }) => {
    const client = getSupabaseServerClient();
    const { error } = await client.from("products").delete().eq("id", data.id);
    if (error) throw new Error(`Failed to delete product: ${error.message}`);
    return { success: true };
  });

export const archiveProduct = createServerFn({ method: "POST" })
  .inputValidator(productIdSchema)
  .handler(async ({ data }) => {
    const client = getSupabaseServerClient();
    const { data: row, error } = await client
      .from("products")
      .update({ archived: true, updated_at: new Date().toISOString() })
      .eq("id", data.id)
      .select()
      .single();

    if (error) throw new Error(`Failed to archive product: ${error.message}`);
    return rowToProduct(row);
  });

export const unarchiveProduct = createServerFn({ method: "POST" })
  .inputValidator(productIdSchema)
  .handler(async ({ data }) => {
    const client = getSupabaseServerClient();
    const { data: row, error } = await client
      .from("products")
      .update({ archived: false, updated_at: new Date().toISOString() })
      .eq("id", data.id)
      .select()
      .single();

    if (error) throw new Error(`Failed to unarchive product: ${error.message}`);
    return rowToProduct(row);
  });

export const deleteProductsByBrand = createServerFn({ method: "POST" })
  .inputValidator(brandSchema)
  .handler(async ({ data }) => {
    const client = getSupabaseServerClient();
    const { error } = await client.from("products").delete().eq("brand", data.brand);
    if (error) throw new Error(`Failed to delete products by brand: ${error.message}`);
    return { success: true, brand: data.brand };
  });

export const deleteAllProducts = createServerFn({ method: "POST" })
  .handler(async () => {
    const client = getSupabaseServerClient();
    const { error } = await client.from("products").delete().neq("id", "00000000-0000-0000-0000-000000000000");
    if (error) throw new Error(`Failed to delete all products: ${error.message}`);
    return { success: true };
  });