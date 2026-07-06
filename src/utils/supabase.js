import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const supabaseClient = (supabaseAccessToken) => {
  const options = supabaseAccessToken
    ? {
        global: { headers: { Authorization: `Bearer ${supabaseAccessToken}` } },
      }
    : {};

  return createClient(supabaseUrl, supabaseKey, options);
};

export default supabaseClient;
