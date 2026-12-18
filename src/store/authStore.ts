import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";
import { ADMIN_EMAIL } from "@/types/userPermission";

// ── Local fallback ──────────────────────────────────────────────

const LOCAL_SESSION_KEY = "tlink_local_session";

interface LocalUser {
  id: string;
  email: string;
  role: string;
  app_metadata: Record<string, unknown>;
  user_metadata: Record<string, unknown>;
  aud: string;
  created_at: string;
}

function getLocalCredentials(): { email: string; password: string } | null {
  const email = import.meta.env.VITE_LOCAL_ADMIN_EMAIL;
  const password = import.meta.env.VITE_LOCAL_ADMIN_PASSWORD;
  if (!email || !password) return null;
  return { email, password };
}

function buildLocalUser(email: string): LocalUser {
  return {
    id: "local-admin",
    email,
    role: "authenticated",
    app_metadata: {},
    user_metadata: { name: "Admin local" },
    aud: "authenticated",
    created_at: new Date().toISOString(),
  };
}

function saveLocalSession(user: LocalUser) {
  localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(user));
}

function clearLocalSession() {
  localStorage.removeItem(LOCAL_SESSION_KEY);
}

function getLocalSession(): LocalUser | null {
  const raw = localStorage.getItem(LOCAL_SESSION_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as LocalUser;
  } catch {
    return null;
  }
}

// ── Hook ────────────────────────────────────────────────────────

export function useSession() {
  const [user, setUser] = useState<User | LocalUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    // Try Supabase first
    supabase.auth
      .getSession()
      .then(({ data: { session } }) => {
        if (cancelled) return;
        if (session?.user) {
          setUser(session.user);
          setLoading(false);
          return;
        }
        // Fallback to local session
        const local = getLocalSession();
        if (local) {
          setUser(local);
        }
        setLoading(false);
      })
      .catch(() => {
        // Supabase unreachable → use local session
        if (!cancelled) {
          const local = getLocalSession();
          if (local) setUser(local);
          setLoading(false);
        }
      });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (cancelled) return;
      if (session?.user) {
        setUser(session.user);
      } else {
        // Check local
        const local = getLocalSession();
        setUser(local ?? null);
      }
      setLoading(false);
    });

    return () => {
      cancelled = true;
      subscription.unsubscribe();
    };
  }, []);

  return { user, loading };
}

// ── Login  (local credentials always work, Supabase as fallback) ─

export async function login(email: string, password: string) {
  const creds = getLocalCredentials();

  // 1. If credentials match local admin → always works
  if (creds && email === creds.email && password === creds.password) {
    const localUser = buildLocalUser(email);
    saveLocalSession(localUser);
    // Log the login action (fire and forget)
    try {
      const { logAction } = await import("@/store/activityLogStore");
      logAction("auth.login", "auth", undefined, email);
    } catch { /* ignore */ }
    return;
  }

  // 2. Try Supabase for other users
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;

  // 3. Supabase succeeded — clear any stale local session
  clearLocalSession();
  // Log the login action (fire and forget)
  try {
    const { logAction } = await import("@/store/activityLogStore");
    logAction("auth.login", "auth", undefined, email);
  } catch { /* ignore */ }
}

export async function register(email: string, password: string) {
  const { error } = await supabase.auth.signUp({ email, password });
  if (error) throw error;
}

export async function logout() {
  // Log the logout action before clearing (fire and forget)
  const local = getLocalSession();
  const email = local?.email;
  if (email) {
    try {
      const { logAction } = await import("@/store/activityLogStore");
      logAction("auth.logout", "auth", undefined, email);
    } catch { /* ignore */ }
  }
  // Clear local session
  clearLocalSession();
  // Try to sign out of Supabase (ignore network errors)
  try {
    await supabase.auth.signOut();
  } catch {
    // silently ignore network errors on logout
  }
}

/** Vérifie si l'utilisateur connecté est l'admin principal */
export function isAdminEmail(email: string | null | undefined): boolean {
  return email?.toLowerCase() === ADMIN_EMAIL.toLowerCase();
}