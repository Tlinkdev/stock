import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getSupabaseServerClient } from "../supabase/client.server";
import type { SimCardRow } from "../supabase/types";

const OPERATORS = ["Orange", "SFR", "Bouygues"] as const;

const simCardInputSchema = z.object({
  operator: z.enum(OPERATORS, { message: "L'opérateur est obligatoire" }),
  quantity: z.number().int(),
});

const simCardIdSchema = z.object({ id: z.string().min(1) });

function rowToSimCard(row: SimCardRow) {
  return {
    id: row.id,
    operator: row.operator,
    quantity: row.quantity,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export const listSimCards = createServerFn({ method: "GET" })
  .handler(async () => {
    const client = getSupabaseServerClient();
    const { data: rows, error } = await client
      .from("sim_cards")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw new Error(`Erreur chargement SIM: ${error.message}`);
    return (rows ?? []).map(rowToSimCard);
  });

export const getSimCard = createServerFn({ method: "GET" })
  .inputValidator(simCardIdSchema)
  .handler(async ({ data }) => {
    const client = getSupabaseServerClient();
    const { data: row, error } = await client
      .from("sim_cards")
      .select("*")
      .eq("id", data.id)
      .single();

    if (error) {
      if (error.code === "PGRST116") return null;
      throw new Error(`Erreur récupération SIM: ${error.message}`);
    }
    return rowToSimCard(row);
  });

export const createSimCard = createServerFn({ method: "POST" })
  .inputValidator(simCardInputSchema)
  .handler(async ({ data }) => {
    const client = getSupabaseServerClient();
    const { data: row, error } = await client
      .from("sim_cards")
      .insert({
        operator: data.operator,
        quantity: data.quantity,
      })
      .select()
      .single();

    if (error) throw new Error(`Erreur création SIM: ${error.message}`);
    return rowToSimCard(row);
  });

export const updateSimCard = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      id: z.string().min(1),
      ...simCardInputSchema.shape,
    }),
  )
  .handler(async ({ data }) => {
    const client = getSupabaseServerClient();
    const { data: row, error } = await client
      .from("sim_cards")
      .update({
        operator: data.operator,
        quantity: data.quantity,
        updated_at: new Date().toISOString(),
      })
      .eq("id", data.id)
      .select()
      .single();

    if (error) throw new Error(`Erreur mise à jour SIM: ${error.message}`);
    return rowToSimCard(row);
  });

export const deleteSimCard = createServerFn({ method: "POST" })
  .inputValidator(simCardIdSchema)
  .handler(async ({ data }) => {
    const client = getSupabaseServerClient();
    const { error } = await client.from("sim_cards").delete().eq("id", data.id);
    if (error) throw new Error(`Erreur suppression SIM: ${error.message}`);
    return { success: true };
  });