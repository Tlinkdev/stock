import { createClient } from "@supabase/supabase-js";
import { getServerConfig } from "../config.server";

import type { Database } from "./types";

let client: ReturnType<typeof createClient<Database>> | null = null;

/**
 * Supabase client for server-side use only (inside createServerFn handlers).
 * Uses the service role key to bypass RLS — never expose this to the browser.
 * The .server.ts suffix ensures Vite strips this module from client bundles.
 */
export function getSupabaseServerClient() {
  if (client) return client;

  const { supabaseUrl, supabaseServiceRoleKey } = getServerConfig();

  if (!supabaseUrl || !supabaseServiceRoleKey) {
    throw new Error(
      "Missing Supabase server credentials. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in your environment.",
    );
  }

  client = createClient<Database>(supabaseUrl, supabaseServiceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });

  return client;
}