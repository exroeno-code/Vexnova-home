import { createClient, type SupabaseClient } from "@supabase/supabase-js";

type PublicEnv = Record<string, string | undefined>;
let cachedClient: SupabaseClient | null | undefined;

/** Browser-only Supabase client. Never expose a service-role key in VITE_* variables. */
export function getSupabase(): SupabaseClient | null {
  if (typeof window === "undefined") return null;
  if (cachedClient !== undefined) return cachedClient;
  const env = import.meta.env as PublicEnv;
  const url = env["VITE_SUPABASE_URL"];
  const key = env["VITE_SUPABASE_PUBLISHABLE_KEY"] ?? env["VITE_SUPABASE_ANON_KEY"];
  cachedClient = url && key
    ? createClient(url, key, {
        auth: {
          flowType: "pkce",
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
        },
      })
    : null;
  return cachedClient;
}
