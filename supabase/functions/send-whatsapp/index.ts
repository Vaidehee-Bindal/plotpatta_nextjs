export const config = {
  auth: false,
};

import { serve } from "https://deno.land/std/http/server.ts";

serve(async (req) => {
  try {
    const { to, message } = await req.json();

    // ✅ CORRECT: use ENV VARIABLE NAMES
    const accountSid = Deno.env.get("TWILIO_ACCOUNT_SID");
    const authToken = Deno.env.get("TWILIO_AUTH_TOKEN");

    if (!accountSid || !authToken) {
      return new Response(
        JSON.stringify({ error: "Twilio credentials missing" }),
        { status: 500 }
      );
    }

    const from = "whatsapp:+14155238886"; // Twilio WhatsApp Sandbox

    const auth = btoa(`${accountSid}:${authToken}`);

    const body = new URLSearchParams({
      From: from,
      To: `whatsapp:+91${to}`,
      Body: message,
    });

    const response = await fetch(
      `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`,
      {
        method: "POST",
        headers: {
          Authorization: `Basic ${auth}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body,
      }
    );

    const result = await response.text();

    return new Response(
      JSON.stringify({ ok: response.ok, result }),
      { status: 200 }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err.message }),
      { status: 500 }
    );
  }
});
