// supabase/functions/get-users-with-subs/index.ts
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from "https://esm.sh/@supabase/supabase-js@2"

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
}

const ADMIN_IDS = [
  "user_33HMdVUbNfTt1JmYS0T8NDVs7fT",  // your Clerk user ID here
  "user_yyyyyyyyyyyyyyyy",  // add more admins if needed
]

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors })

  const token = req.headers.get("authorization")?.replace("Bearer ", "") ?? ""
  let payload: any
  try {
    payload = JSON.parse(atob(token.split(".")[1]))
  } catch {
    return new Response("Unauthorized", { status: 401 })
  }

  const callerId = payload?.sub
  if (!ADMIN_IDS.includes(callerId)) {
    return new Response("Forbidden", { status: 403 })
  }

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
  )

  const { data: users, error } = await supabase
    .from("users")
    .select("id, clerk_id, email, name, image_url, role, plan, listings_used, created_at")
    .order("created_at", { ascending: false })

  if (error) return new Response(error.message, { status: 500 })

  const { data: subs } = await supabase
    .from("subscriptions")
    .select("user_id, status, source, starts_at, expires_at, plans(name, category, duration_days)")
    .eq("status", "active")
    .gt("expires_at", new Date().toISOString())

  const subMap = Object.fromEntries((subs ?? []).map(s => [s.user_id, s]))
  const result = users.map(u => ({
    ...u,
    subscription: subMap[u.clerk_id] ?? null,
  }))

  return new Response(JSON.stringify(result), {
    headers: { ...cors, "Content-Type": "application/json" },
  })
})