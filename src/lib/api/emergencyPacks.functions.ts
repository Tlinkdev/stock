import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getSupabaseServerClient } from "../supabase/client.server";
import type {
  EmergencyPackRow,
  EmergencyPackItemRow,
  EmergencyPackDistributionRow,
} from "../supabase/types";

// ─── Zod schemas ────────────────────────────────────────────────

const packInputSchema = z.object({
  salespersonEmail: z.string().email("Email invalide"),
  salespersonName: z.string().min(1, "Nom obligatoire"),
  totalPacks: z.number().int().min(1, "Au moins 1 pack"),
  notes: z.string().optional(),
  items: z
    .array(
      z.object({
        productType: z.string().min(1, "Type de produit obligatoire"),
        productSerialNumber: z.string().min(1, "Numéro de série obligatoire"),
        productName: z.string().optional(),
        quantity: z.number().int().min(1, "Au moins 1"),
      }),
    )
    .min(0),
});

const distributeSchema = z.object({
  packId: z.string().min(1),
  packItemId: z.string().min(1),
  quantity: z.number().int().min(1, "Quantité doit être >= 1"),
});

const packIdSchema = z.object({ id: z.string().min(1) });

const updatePackSchema = z.object({
  id: z.string().min(1),
  salespersonEmail: z.string().email("Email invalide"),
  salespersonName: z.string().min(1, "Nom obligatoire"),
  totalPacks: z.number().int().min(1, "Au moins 1 pack"),
  notes: z.string().optional(),
});

// ─── DB mapping helpers ─────────────────────────────────────────

function rowToPack(row: EmergencyPackRow) {
  return {
    id: row.id,
    salespersonEmail: row.salesperson_email,
    salespersonName: row.salesperson_name,
    totalPacks: row.total_packs,
    notes: row.notes ?? undefined,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function rowToPackItem(row: EmergencyPackItemRow) {
  return {
    id: row.id,
    packId: row.pack_id,
    productType: row.product_type,
    productSerialNumber: row.product_serial_number,
    productName: row.product_name ?? undefined,
    quantity: row.quantity,
    createdAt: row.created_at,
  };
}

function rowToDistribution(row: EmergencyPackDistributionRow) {
  return {
    id: row.id,
    packId: row.pack_id,
    packItemId: row.pack_item_id ?? undefined,
    productName: row.product_name ?? undefined,
    productType: row.product_type,
    productSerialNumber: row.product_serial_number,
    quantity: row.quantity,
    distributedAt: row.distributed_at,
  };
}

// ─── Server functions ───────────────────────────────────────────

export const listEmergencyPacks = createServerFn({ method: "GET" }).handler(async () => {
  const client = getSupabaseServerClient();

  const { data: packRows, error: packError } = await client
    .from("emergency_packs")
    .select("*")
    .order("created_at", { ascending: false });

  if (packError) throw new Error(`Erreur chargement packs: ${packError.message}`);
  if (!packRows?.length) return [];

  const packIds = packRows.map((p) => p.id);

  const { data: itemRows, error: itemError } = await client
    .from("emergency_pack_items")
    .select("*")
    .in("pack_id", packIds)
    .order("created_at", { ascending: false });

  if (itemError) throw new Error(`Erreur chargement articles: ${itemError.message}`);

  return packRows.map((packRow) => {
    const items = (itemRows ?? [])
      .filter((ir) => ir.pack_id === packRow.id)
      .map(rowToPackItem);
    return {
      ...rowToPack(packRow),
      items,
    };
  });
});

export const getEmergencyPack = createServerFn({ method: "GET" })
  .inputValidator(packIdSchema)
  .handler(async ({ data }) => {
    const client = getSupabaseServerClient();

    const { data: packRow, error: packError } = await client
      .from("emergency_packs")
      .select("*")
      .eq("id", data.id)
      .single();

    if (packError) {
      if (packError.code === "PGRST116") return null;
      throw new Error(`Erreur récupération pack: ${packError.message}`);
    }

    const { data: itemRows } = await client
      .from("emergency_pack_items")
      .select("*")
      .eq("pack_id", data.id)
      .order("created_at", { ascending: false });

    const { data: distributionRows } = await client
      .from("emergency_pack_distributions")
      .select("*")
      .eq("pack_id", data.id)
      .order("distributed_at", { ascending: false });

    return {
      ...rowToPack(packRow),
      items: (itemRows ?? []).map(rowToPackItem),
      distributions: (distributionRows ?? []).map(rowToDistribution),
    };
  });

export const createEmergencyPack = createServerFn({ method: "POST" })
  .inputValidator(packInputSchema)
  .handler(async ({ data }) => {
    const client = getSupabaseServerClient();

    const { data: packRow, error: packError } = await client
      .from("emergency_packs")
      .insert({
        salesperson_email: data.salespersonEmail,
        salesperson_name: data.salespersonName,
        total_packs: data.totalPacks,
        notes: data.notes ?? null,
      })
      .select()
      .single();

    if (packError) throw new Error(`Erreur création pack: ${packError.message}`);

    let itemRows: EmergencyPackItemRow[] | null = [];
    if (data.items.length > 0) {
      const itemsToInsert = data.items.map((item) => ({
        pack_id: packRow.id,
        product_type: item.productType,
        product_serial_number: item.productSerialNumber,
        product_name: item.productName ?? null,
        quantity: item.quantity,
      }));

      const result = await client
        .from("emergency_pack_items")
        .insert(itemsToInsert)
        .select();

      if (result.error) throw new Error(`Erreur création articles: ${result.error.message}`);
      itemRows = result.data;
    }

    return {
      ...rowToPack(packRow),
      items: (itemRows ?? []).map(rowToPackItem),
    };
  });

export const updateEmergencyPack = createServerFn({ method: "POST" })
  .inputValidator(updatePackSchema)
  .handler(async ({ data }) => {
    const client = getSupabaseServerClient();

    const { data: packRow, error: packError } = await client
      .from("emergency_packs")
      .update({
        salesperson_email: data.salespersonEmail,
        salesperson_name: data.salespersonName,
        total_packs: data.totalPacks,
        notes: data.notes ?? null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", data.id)
      .select()
      .single();

    if (packError) throw new Error(`Erreur mise à jour pack: ${packError.message}`);

    const { data: itemRows } = await client
      .from("emergency_pack_items")
      .select("*")
      .eq("pack_id", data.id);

    return {
      ...rowToPack(packRow),
      items: (itemRows ?? []).map(rowToPackItem),
    };
  });

const addItemSchema = z.object({
  packId: z.string().min(1),
  productType: z.string().min(1, "Type de produit obligatoire"),
  productSerialNumber: z.string().min(1, "Numéro de série obligatoire"),
  productName: z.string().optional(),
});

export const addItemToPack = createServerFn({ method: "POST" })
  .inputValidator(addItemSchema)
  .handler(async ({ data }) => {
    const client = getSupabaseServerClient();

    const { data: itemRow, error } = await client
      .from("emergency_pack_items")
      .insert({
        pack_id: data.packId,
        product_type: data.productType,
        product_serial_number: data.productSerialNumber,
        product_name: data.productName ?? null,
        quantity: 1,
      })
      .select()
      .single();

    if (error) throw new Error(`Erreur ajout article: ${error.message}`);
    return rowToPackItem(itemRow);
  });

export const deleteEmergencyPack = createServerFn({ method: "POST" })
  .inputValidator(packIdSchema)
  .handler(async ({ data }) => {
    const client = getSupabaseServerClient();
    const { error } = await client.from("emergency_packs").delete().eq("id", data.id);
    if (error) throw new Error(`Erreur suppression pack: ${error.message}`);
    return { success: true };
  });

export const distributeProduct = createServerFn({ method: "POST" })
  .inputValidator(distributeSchema)
  .handler(async ({ data }) => {
    const client = getSupabaseServerClient();

    // 1. Get the pack item
    const { data: packItem, error: itemError } = await client
      .from("emergency_pack_items")
      .select("*")
      .eq("id", data.packItemId)
      .single();

    if (itemError || !packItem) {
      throw new Error("Article de pack introuvable");
    }

    if (packItem.quantity < data.quantity) {
      throw new Error(
        `Quantité insuffisante dans le pack. Disponible: ${packItem.quantity}, Demandé: ${data.quantity}`,
      );
    }

    // 2. Create distribution record
    const { error: distError } = await client.from("emergency_pack_distributions").insert({
      pack_id: data.packId,
      pack_item_id: data.packItemId,
      product_name: packItem.product_name,
      product_type: packItem.product_type,
      product_serial_number: packItem.product_serial_number,
      quantity: data.quantity,
    });

    if (distError) throw new Error(`Erreur enregistrement distribution: ${distError.message}`);

    // 3. Decrement pack item quantity
    const newItemQty = packItem.quantity - data.quantity;
    const { error: updateItemError } = await client
      .from("emergency_pack_items")
      .update({ quantity: newItemQty })
      .eq("id", data.packItemId);

    if (updateItemError) throw new Error(`Erreur mise à jour article: ${updateItemError.message}`);

    // 4. Find product by serial number and mark as archived / create if missing
    const { data: existing, error: prodError } = await client
      .from("products")
      .select("*")
      .eq("serial_number", packItem.product_serial_number);

    if (prodError) throw new Error(`Erreur recherche produit: ${prodError.message}`);

    if (existing && existing.length > 0) {
      // Archive all matching products (each is a unique item with quantity=1)
      for (const product of existing) {
        await client
          .from("products")
          .update({ archived: true, updated_at: new Date().toISOString() })
          .eq("id", product.id);
      }
    } else {
      // No matching product in inventory — create one so it appears in the product table
      await client.from("products").insert({
        name: packItem.product_name || packItem.product_type,
        product_type: packItem.product_type,
        quantity: 1,
        serial_number: packItem.product_serial_number,
        brand: "Distribué",
        category: "Classique",
        archived: true,
        description: "Créé automatiquement lors de la distribution depuis un pack de secours.",
      });
    }

    return { success: true };
  });