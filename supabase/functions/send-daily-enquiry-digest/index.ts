import { serve } from "https://deno.land/std/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js";

serve(async () => {
  try {

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    const { data, error } = await supabase
      .from("enquiry_notifications")
      .select("*")
      .eq("is_sent", false);

    if (error) {
      throw error;
    }

if (!data || data.length === 0) {

  return new Response(
    JSON.stringify({
      message: "No new enquiries found",
    }),
    {
      status: 200,
    }
  );
}


    const grouped: Record<string, any[]> = {};

    for (const item of data || []) {

      if (!grouped[item.owner_email]) {
        grouped[item.owner_email] = [];
      }

      grouped[item.owner_email].push(item);
    }

    for (const email in grouped) {

      const enquiries = grouped[email];

      await fetch("https://api.resend.com/emails", {
        method: "POST",

        headers: {
          Authorization: `Bearer ${Deno.env.get("RESEND_API_KEY")}`,
          "Content-Type": "application/json",
        },

        body: JSON.stringify({

          from: "PlotPatta <noreply@plotpatta.com>",

          to: email,

          subject: `You received ${enquiries.length} new enquiries today`,

html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
</head>

<body style="
  margin:0;
  padding:0;
  background:#f5f7fb;
  font-family:Arial,sans-serif;
">

  <table width="100%" cellpadding="0" cellspacing="0">
    <tr>
      <td align="center" style="padding:40px 20px;">

        <table width="600" cellpadding="0" cellspacing="0" style="
          background:#ffffff;
          border-radius:12px;
          overflow:hidden;
          box-shadow:0 2px 10px rgba(0,0,0,0.05);
        ">

          <!-- Header -->
          <tr>
            <td style="
              background:#0f172a;
              padding:28px 24px;
              text-align:center;
            ">

              <h1 style="
                color:#ffffff;
                margin:0;
                font-size:30px;
                font-weight:700;
              ">
                PlotPatta.com
              </h1>

              <p style="
                color:#86efac;
                margin-top:10px;
                margin-bottom:0;
                font-size:15px;
                font-weight:600;
              ">
                Plot Milega, Yahin Milega!
              </p>

            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:32px;">

              <h2 style="
                margin-top:0;
                color:#111827;
                font-size:26px;
              ">
                You received ${enquiries.length} new enquiries
              </h2>

              <p style="
                color:#4b5563;
                line-height:1.7;
                font-size:15px;
              ">
                Buyers are showing interest in your property listings on PlotPatta.
              </p>

            
<!-- Latest Buyer -->
<div style="
  background:#f8fafc;
  border:1px solid #e5e7eb;
  border-radius:12px;
  padding:24px;
  margin-top:28px;
">

  <p style="
    margin:0;
    font-size:13px;
    color:#6b7280;
    text-transform:uppercase;
    letter-spacing:1px;
    font-weight:600;
  ">
    Latest Enquiry
  </p>

  <!-- Name -->
  <div style="margin-top:20px;">

    <p style="
      margin:0 0 6px 0;
      font-size:13px;
      color:#6b7280;
      font-weight:600;
    ">
      Buyer Name
    </p>

    <h2 style="
      margin:0;
      font-size:24px;
      color:#111827;
      font-weight:700;
    ">
      ${enquiries[enquiries.length - 1].applicant_name}
    </h2>

  </div>

  <!-- Phone -->
  <div style="margin-top:22px;">

    <p style="
      margin:0 0 6px 0;
      font-size:13px;
      color:#6b7280;
      font-weight:600;
    ">
      Contact Number
    </p>

    <a
      href="tel:${enquiries[enquiries.length - 1].applicant_phone}"
      style="
        color:#16a34a;
        text-decoration:none;
        font-size:20px;
        font-weight:700;
      "
    >
      ${enquiries[enquiries.length - 1].applicant_phone}
    </a>

  </div>

  <!-- Email -->
  <div style="margin-top:22px;">

    <p style="
      margin:0 0 6px 0;
      font-size:13px;
      color:#6b7280;
      font-weight:600;
    ">
      Email Address
    </p>

    <p style="
      margin:0;
      font-size:16px;
      color:#111827;
      font-weight:500;
      word-break:break-word;
    ">
      ${enquiries[enquiries.length - 1].applicant_email}
    </p>

  </div>

</div>

              <!-- Other Buyers -->
              ${
                enquiries.length > 1
                ? `
                <div style="
                  margin-top:20px;
                  padding:18px;
                  background:#eff6ff;
                  border-radius:10px;
                  color:#1e40af;
                  font-size:15px;
                  line-height:1.6;
                ">
                  And ${enquiries.length - 1} other buyers also showed interest in your properties.
                </div>
                `
                : ''
              }

              <!-- CTA -->
              <div style="
                text-align:center;
                margin-top:36px;
              ">

                <a
                  href="https://plotpatta.com/dashboard"
                  style="
                    display:inline-block;
                    background:#16a34a;
                    color:#ffffff;
                    text-decoration:none;
                    padding:14px 26px;
                    border-radius:8px;
                    font-size:15px;
                    font-weight:600;
                  "
                >
                  Open Dashboard
                </a>

              </div>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="
              background:#f8fafc;
              padding:24px;
              text-align:center;
            ">

              <p style="
                margin:0;
                color:#6b7280;
                font-size:13px;
              ">
                © 2026 PlotPatta. All rights reserved.
              </p>

              <p style="
                margin-top:8px;
                color:#9ca3af;
                font-size:12px;
              ">
                You're receiving this email because you listed a property on PlotPatta.
              </p>

            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>

</body>
</html>
`
        }),
      });
    }

    await supabase
      .from("enquiry_notifications")
      .update({ is_sent: true })
      .eq("is_sent", false);

    return new Response(
      JSON.stringify({
        success: true,
      }),
      {
        status: 200,
      }
    );

  } catch (err) {

    return new Response(
      JSON.stringify({
        error: err.message,
      }),
      {
        status: 500,
      }
    );
  }
});