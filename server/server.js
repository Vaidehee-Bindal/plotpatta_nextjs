import express from "express";
import dotenv from "dotenv";
import { Webhook } from "svix";
import { createClient } from "@supabase/supabase-js";
import cors from "cors";

dotenv.config({ path: "./server/.env" }); // ✅ ensure correct path

const app = express();

// ⚠️ IMPORTANT: raw body needed for webhook verification
app.use(
  "/webhooks/clerk",
  express.raw({ type: "application/json" })
);

app.use(cors());
app.use(express.json());

// ✅ Supabase client (FIXED ENV)
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

// 🔥 HEALTH CHECK (VERY IMPORTANT FOR DEBUG)
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

// 🔔 CLERK WEBHOOK
app.post("/webhooks/clerk", async (req, res) => {
  try {
    const payload = req.body;
    const headers = req.headers;

    const wh = new Webhook(process.env.CLERK_WEBHOOK_SECRET);

    // ✅ verify webhook (IMPORTANT)
    const evt = wh.verify(payload, headers);

    const { type, data } = evt;

    console.log("📩 Webhook received:", type);

    // 👉 USER CREATED
    if (type === "user.created") {
      const email = data.email_addresses[0]?.email_address;

      const { error } = await supabase.from("users").insert({
        clerk_id: data.id,
        email,
        name: `${data.first_name || ""} ${data.last_name || ""}`,
        image_url: data.image_url,
        plan: "free",
      });

      if (error) {
        console.error("❌ Insert error:", error);
      } else {
        console.log("✅ User inserted:", email);
      }
    }

    // 👉 USER UPDATED
    if (type === "user.updated") {
      const { error } = await supabase
        .from("users")
        .update({
          email: data.email_addresses[0]?.email_address,
          name: `${data.first_name || ""} ${data.last_name || ""}`,
          image_url: data.image_url,
        })
        .eq("clerk_id", data.id);

      if (error) console.error("❌ Update error:", error);
      else console.log("🔄 User updated");
    }

    // 👉 USER DELETED
    if (type === "user.deleted") {
      const { error } = await supabase
        .from("users")
        .delete()
        .eq("clerk_id", data.id);

      if (error) console.error("❌ Delete error:", error);
      else console.log("🗑 User deleted");
    }

    res.status(200).json({ success: true });
  } catch (err) {
    console.error("🚨 Webhook error:", err.message);
    res.status(400).json({ error: "Webhook failed" });
  }
});

app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
  console.warn(
    "Note: This standalone Express server is deprecated if you use the Next App Router webhook at /api/webhooks/clerk. Keep this file only if you intend to deploy a separate webhook service."
  );
});




