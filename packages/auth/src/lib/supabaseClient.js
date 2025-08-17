import { createClient } from "@supabase/supabase-js";

let client; // can be null when not configured
export function getSupabaseClient() {
  if (client !== undefined) return client;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anon) {
    // not configured; return null and let UI handle it gracefully
    client = null;
    return client;
  }
  client = createClient(url, anon);
  return client;
}
