import { Webhook } from "svix";
import { createClient } from "@supabase/supabase-js";

// POST /api/webhooks/clerk
export async function POST(req) {
  try {
    const secret = process.env.CLERK_WEBHOOK_SECRET;
    if (!secret) throw new Error('CLERK_WEBHOOK_SECRET is not set');

    // Read raw body for verification
    const bodyBuffer = Buffer.from(await req.arrayBuffer());

    // Convert Headers to plain object
    const headers = {};
    for (const [k, v] of req.headers) headers[k] = v;

    const wh = new Webhook(secret);
    const evt = wh.verify(bodyBuffer, headers);

    const { type, data } = evt;

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY
    );

    if (type === "user.created") {
      const email = data.email_addresses?.[0]?.email_address;
      const { error } = await supabase.from("users").insert({
        clerk_id: data.id,
        email,
        name: `${data.first_name || ""} ${data.last_name || ""}`,
        image_url: data.image_url,
        plan: "free",
      });
      if (error) console.error("Insert error:", error);
    }

    if (type === "user.updated") {
      const { error } = await supabase
        .from("users")
        .update({
          email: data.email_addresses?.[0]?.email_address,
          name: `${data.first_name || ""} ${data.last_name || ""}`,
          image_url: data.image_url,
        })
        .eq("clerk_id", data.id);
      if (error) console.error("Update error:", error);
    }

    if (type === "user.deleted") {
      const { error } = await supabase.from("users").delete().eq("clerk_id", data.id);
      if (error) console.error("Delete error:", error);
    }

    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (err) {
    console.error("Webhook error:", err?.message || err);
    return new Response(JSON.stringify({ error: "Webhook failed" }), { status: 400 });
  }
}

export const runtime = 'nodejs';
