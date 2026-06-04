import { createClient } from "@supabase/supabase-js";

import type { Database } from "./types";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "Missing Supabase client credentials. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env file.",
  );
}

/**
 * Supabase client for browser-side use.
 * Uses the anon key with RLS — safe to expose to the client.
 * Import this in React components for realtime subscriptions or
 * client-side mutations that respect Row Level Security.
 */
export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);