import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getSupabaseServerClient } from "../supabase/client.server";
import type { ActivityLog, ActionType, DetailsValue } from "@/types/activityLog";

// ─── Zod schemas ────────────────────────────────────────────────

const logActivitySchema = z.object({
  userEmail: z.string(),
  actionType: z.string(),
  entityType: z.string(),
  entityId: z.string().optional(),
  entityName: z.string().optional(),
  details: z.record(z.union([z.string(), z.number(), z.boolean(), z.null()])).optional(),
});

// ─── DB mapping helpers ─────────────────────────────────────────

function rowToActivityLog(row: {
  id: string;
  user_email: string;
  action_type: string;
  entity_type: string;
  entity_id: string | null;
  entity_name: string | null;
  details: unknown;
  created_at: string;
}): ActivityLog {
  return {
    id: row.id,
    userEmail: row.user_email,
    actionType: row.action_type as ActionType,
    entityType: row.entity_type,
    entityId: row.entity_id ?? undefined,
    entityName: row.entity_name ?? undefined,
    details: row.details ? (row.details as Record<string, DetailsValue>) : undefined,
    createdAt: row.created_at,
  };
}

// ─── Server functions ───────────────────────────────────────────

export const logActivity = createServerFn({ method: "POST" })
  .inputValidator(logActivitySchema)
  .handler(async ({ data }) => {
    const client = getSupabaseServerClient();

    const { data: row, error } = await client
      .from("activity_logs")
      .insert({
        user_email: data.userEmail,
        action_type: data.actionType,
        entity_type: data.entityType,
        entity_id: data.entityId ?? null,
        entity_name: data.entityName ?? null,
        details: data.details ?? null,
      })
      .select()
      .single();

    if (error) throw new Error(`Failed to log activity: ${error.message}`);
    return rowToActivityLog(row);
  });

export const listActivities = createServerFn({ method: "GET" }).handler(async () => {
  const client = getSupabaseServerClient();

  const { data: rows, error } = await client
    .from("activity_logs")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(200);

  if (error) throw new Error(`Failed to list activities: ${error.message}`);
  return (rows ?? []).map(rowToActivityLog);
});