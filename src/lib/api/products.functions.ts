import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { getSupabaseServerClient } from "../supabase/client.server";
import type { ProductRow } from "../supabase/types";

// ─── Zod schemas ────────────────────────────────────────────────

const productInputSchema = z.object({
  name: z.string().min(1, "Name is required"),
  productType: z.string().min(1),
  quantity: z.number().int().min(0),
  serialNumber: z.string().min(1, "Serial number is required"),
  brand: z.string().min(1, "Brand is required"),
  category: z.string().min(1),
  description: z.string().optional(),
});

const productIdSchema = z.object({ id: z.string().min(1) });

const listQuerySchema = z.object({
  category: z.string().optional(),
  status: z.string().optional(),
  search: z.string().optional(),
});

// ─── DB mapping helpers ─────────────────────────────────────────

function rowToProduct(row: ProductRow) {
  return {
    id: row.id,
    name: row.name,
    productType: row.product_type,
    quantity: row.quantity,
    serialNumber: row.serial_number,
    brand: row.brand,
    category: row.category,
    status: row.status,
    description: row.description ?? undefined,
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
    if (data?.status) {
      query = query.eq("status", data.status);
    }
    if (data?.search) {
      query = query.or(
        `name.ilike.%${data.search}%,serial_number.ilike.%${data.search}%,brand.ilike.%${data.search}%`,
      );
    }

    const { data: rows, error } = await query;
    if (error) throw new Error(`Failed to fetch products: ${error.message}`);
    return (rows ?? []).map(rowToProduct);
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
    return rowToProduct(row);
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
        quantity: data.quantity,
        serial_number: data.serialNumber,
        brand: data.brand,
        category: data.category,
        status: data.quantity === 0 ? "Out of stock" : data.quantity <= 5 ? "Low stock" : "Available",
        description: data.description ?? null,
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
        quantity: data.quantity,
        serial_number: data.serialNumber,
        brand: data.brand,
        category: data.category,
        status: data.quantity === 0 ? "Out of stock" : data.quantity <= 5 ? "Low stock" : "Available",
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