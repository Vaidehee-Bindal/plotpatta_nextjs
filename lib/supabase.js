"use client";

import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;


const supabaseClient = (supabaseAccessToken) => {
  const options = supabaseAccessToken
    ? {
        global: { headers: { Authorization: `Bearer ${supabaseAccessToken}` } },
      }
    : {};

  return createClient(supabaseUrl, supabaseAnonKey, options);
};

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default supabaseClient;



