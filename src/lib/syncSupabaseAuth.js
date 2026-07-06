// lib/syncSupabaseAuth.js
import { supabase } from "@/utils/supabase";

export const syncSupabaseAuth = async (session) => {
  if (!session) return;

  const token = await session.getToken({ template: "supabase" });
  if (!token) return;

  supabase.auth.setAuth(token);
};
