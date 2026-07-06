import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from "https://esm.sh/@supabase/supabase-js@2"
import { Resend } from "npm:resend"

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
}

// ✅ Resend
const resend = new Resend(
  Deno.env.get("RESEND_API_KEY")
)

serve(async (req) => {

  // ✅ OPTIONS
  if (req.method === "OPTIONS") {

    return new Response(
      "ok",
      { headers: cors }
    )
  }

  try {

    // ✅ Supabase
    const supabase =
      createClient(
        Deno.env.get(
          "SUPABASE_URL"
        )!,
        Deno.env.get(
          "SUPABASE_SERVICE_ROLE_KEY"
        )!
      )

    // ✅ Current Date
    const now = new Date()

    // ✅ 7 Days Later
    const sevenDaysLater =
      new Date()

    sevenDaysLater.setDate(
      now.getDate() + 7
    )

    // ✅ Fetch Active Subs
    const {
      data: subscriptions,
      error,
    } = await supabase
      .from("subscriptions")
      .select(`
        *,
        plans (*)
      `)
      .eq(
        "status",
        "active"
      )
      .lte(
        "expires_at",
        sevenDaysLater.toISOString()
      )
      .gte(
        "expires_at",
        now.toISOString()
      )

    if (error) {

      return new Response(

        JSON.stringify({
          success: false,
          error: error.message,
        }),

        {
          status: 500,
          headers: {
            ...cors,
            "Content-Type":
              "application/json",
          },
        }
      )
    }

    console.log(
      "Subscriptions Found:",
      subscriptions?.length || 0
    )

    // ✅ Loop Users
    for (const sub of subscriptions || []) {

      // ✅ Fetch User
      const {
        data: user,
      } = await supabase
        .from("users")
        .select("*")
        .eq(
          "clerk_id",
          sub.user_id
        )
        .single()

      if (
        !user ||
        !user.email
      ) {

        console.log(
          "User email missing"
        )

        continue
      }

      // ✅ Remaining Days
      const remainingDays =
        Math.ceil(
          (
            new Date(
              sub.expires_at
            ).getTime() -
            Date.now()
          ) / 86400000
        )

      console.log(
        "Sending expiry email to:",
        user.email
      )

      // ✅ Send Email
      
const emailResponse =
  await resend.emails.send({

    from:
      "PlotPatta Support <noreply@plotpatta.com>",

    to: [user.email],

    subject:
      `Your PlotPatta Subscription Expires in ${remainingDays} Days ⚠️`,

    html: `
      <div style="
        margin:0;
        padding:0;
        background:#f4f7fb;
        font-family:
        Arial,
        Helvetica,
        sans-serif;
      ">

        <div style="
          max-width:640px;
          margin:40px auto;
          background:#ffffff;
          border-radius:24px;
          overflow:hidden;
          box-shadow:
          0 12px 40px rgba(0,0,0,0.08);
        ">

          <!-- HEADER -->
          <div style="
            background:
            linear-gradient(
              135deg,
              #EF4444,
              #F97316
            );
            padding:42px 36px;
            text-align:center;
          ">

            <img
              src="https://res.cloudinary.com/dz6qkksvj/image/upload/v1776766391/plotpatta-logo-removebg-preview_tvxfvw.png"
              alt="PlotPatta"
              style="
                height:54px;
                margin-bottom:24px;
              "
            />

            <h1 style="
              margin:0;
              font-size:30px;
              line-height:1.2;
              color:white;
              font-weight:700;
            ">
              Subscription Expiring Soon ⚠️
            </h1>

            <p style="
              margin-top:14px;
              color:rgba(255,255,255,0.92);
              font-size:16px;
              line-height:1.7;
            ">
              Renew your subscription to continue accessing premium features on PlotPatta.
            </p>

          </div>

          <!-- BODY -->
          <div style="
            padding:42px 36px;
            color:#1f2937;
          ">

            <p style="
              font-size:16px;
              margin:0 0 18px;
            ">
              Hi ${
                user.name ||
                "User"
              },
            </p>

            <p style="
              font-size:16px;
              line-height:1.8;
              color:#4b5563;
              margin-bottom:26px;
            ">
              Your current PlotPatta subscription is about to expire.

              Renew now to continue posting listings, managing leads, and accessing premium platform features.
            </p>

            <!-- INFO CARD -->
            <div style="
              background:#f8fafc;
              border:1px solid #e5e7eb;
              border-radius:18px;
              padding:24px;
              margin-bottom:30px;
            ">

              <h3 style="
                margin-top:0;
                margin-bottom:18px;
                font-size:18px;
                color:#111827;
              ">
                Subscription Details
              </h3>

              <table
                width="100%"
                cellpadding="0"
                cellspacing="0"
              >

                <tr>
                  <td style="
                    padding-bottom:14px;
                    font-size:15px;
                    color:#374151;
                  ">
                    <strong>
                      Plan:
                    </strong>
                    ${
                      sub.plans?.name
                    }
                  </td>
                </tr>

                <tr>
                  <td style="
                    padding-bottom:14px;
                    font-size:15px;
                    color:#374151;
                  ">
                    <strong>
                      Days Remaining:
                    </strong>
                    ${remainingDays}
                  </td>
                </tr>

                <tr>
                  <td style="
                    font-size:15px;
                    color:#374151;
                  ">
                    <strong>
                      Expiry Date:
                    </strong>
                    ${new Date(
                      sub.expires_at
                    ).toDateString()}
                  </td>
                </tr>

              </table>

            </div>

            <!-- CTA -->
            <div style="
              text-align:center;
              margin-top:34px;
            ">

              <a
                href="https://plotpatta.com/dashboard?tab=subscription"
                style="
                  background:#EF4444;
                  color:white;
                  text-decoration:none;
                  padding:16px 28px;
                  border-radius:14px;
                  display:inline-block;
                  font-size:16px;
                  font-weight:600;
                  box-shadow:
                  0 8px 20px rgba(239,68,68,0.25);
                "
              >
                Renew Subscription
              </a>

            </div>

            <!-- SUPPORT -->
            <div style="
              margin-top:44px;
              padding-top:30px;
              border-top:1px solid #e5e7eb;
            ">

              <p style="
                margin:0 0 12px;
                font-size:16px;
                color:#111827;
                font-weight:700;
              ">
                Need Help?
              </p>

              <p style="
                margin:0;
                font-size:14px;
                color:#6b7280;
                line-height:1.9;
              ">
                Our support team is always here to assist you.
              </p>

              <div style="
                margin-top:22px;
              ">

                <div style="
                  margin-bottom:14px;
                  display:flex;
                  align-items:center;
                ">

                  <img
                    src="https://cdn-icons-png.flaticon.com/512/561/561127.png"
                    width="17"
                    height="17"
                    style="
                      margin-right:10px;
                    "
                  />

                  <a
                    href="mailto:contact@plotpatta.com"
                    style="
                      color:#4F46E5;
                      text-decoration:none;
                      font-size:14px;
                      font-weight:500;
                    "
                  >
                    contact@plotpatta.com
                  </a>

                </div>

                <div style="
                  margin-bottom:14px;
                  display:flex;
                  align-items:center;
                ">

                  <img
                    src="https://cdn-icons-png.flaticon.com/512/724/724664.png"
                    width="17"
                    height="17"
                    style="
                      margin-right:10px;
                    "
                  />

                  <a
                    href="tel:+918955665566"
                    style="
                      color:#4F46E5;
                      text-decoration:none;
                      font-size:14px;
                      font-weight:500;
                    "
                  >
                    +91 8955665566
                  </a>

                </div>

              </div>

            </div>

          </div>

          <!-- FOOTER -->
          <div style="
            background:#f9fafb;
            border-top:1px solid #e5e7eb;
            padding:26px 22px;
            text-align:center;
          ">

            <p style="
              margin:0;
              font-size:13px;
              color:#9ca3af;
              line-height:1.9;
            ">
              © 2026 PlotPatta.com — All rights reserved.
              <br />
              Plot Milega, Yanhi Milega.
              <br />
              Jaipur, Rajasthan, India
            </p>

          </div>

        </div>

      </div>
    `,
  })


      console.log(
        "Email Response:",
        emailResponse
      )
    }

    // ✅ Success
    return new Response(

      JSON.stringify({

        success: true,

        message:
          "Expiry reminders sent",
      }),

      {
        headers: {
          ...cors,
          "Content-Type":
            "application/json",
        },
      }
    )

  } catch (error) {

    console.error(
      "Function Error:",
      error
    )

    return new Response(

      JSON.stringify({

        success: false,

        error:
          error.message,
      }),

      {
        status: 500,
        headers: {
          ...cors,
          "Content-Type":
            "application/json",
        },
      }
    )
  }
})