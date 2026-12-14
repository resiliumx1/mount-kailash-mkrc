import { createClient } from "@supabase/supabase-js";

// Live Mount Kailash Supabase project (same backend as mountkailashslu.com).
// Publishable (anon) key: read access is limited by row-level security.
export const SUPABASE_URL = "https://mcwthjcpcajhvhwpuvvs.supabase.co";
export const SUPABASE_KEY = "sb_publishable__mS0T4dKKou7TE45IhN3PQ_cPJ1MqnT";

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});

/** Previews never write to production: forms, payments and bookings are switched off. */
export const PREVIEW_MODE = true;
