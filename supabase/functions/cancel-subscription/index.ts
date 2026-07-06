import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

import { createClient }
from "https://esm.sh/@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {

  // ✅ OPTIONS
  if (req.method === "OPTIONS") {

    return new Response(
      "ok",
      { headers: cors }
    );
  }

  try {

    // ✅ BODY
    const {
      clerkId
    } = await req.json();

    if (!clerkId) {

      return new Response(

        JSON.stringify({
          success: false,
          error:
            "Missing clerkId",
        }),

        {
          status: 400,
          headers: {
            ...cors,
            "Content-Type":
              "application/json",
          },
        }
      );
    }

    // ✅ SUPABASE
    const supabase =
      createClient(

        Deno.env.get(
          "SUPABASE_URL"
        )!,

        Deno.env.get(
          "SUPABASE_SERVICE_ROLE_KEY"
        )!
      );

    // ✅ FETCH USER
    const {
      data: user,
      error: userError
    } = await supabase

      .from("users")

      .select("*")

      .eq(
        "clerk_id",
        clerkId
      )

      .single();

    if (
      userError ||
      !user
    ) {

      return new Response(

        JSON.stringify({

          success: false,

          error:
            "User not found",
        }),

        {
          status: 404,
          headers: {
            ...cors,
            "Content-Type":
              "application/json",
          },
        }
      );
    }

    // ✅ FETCH STARTER PLAN
    const {
      data: starterPlan,
      error: starterError
    } = await supabase

      .from("plans")

      .select("*")

      .eq(
        "price_paise",
        0
      )

      .single();

    if (
      starterError ||
      !starterPlan
    ) {

      return new Response(

        JSON.stringify({

          success: false,

          error:
            "Starter plan not found",
        }),

        {
          status: 404,
          headers: {
            ...cors,
            "Content-Type":
              "application/json",
          },
        }
      );
    }

    // ✅ CANCEL ACTIVE SUBSCRIPTIONS
    await supabase

      .from("subscriptions")

      .update({

        status:
          "cancelled",
      })

      .eq(
        "user_id",
        clerkId
      )

      .eq(
        "status",
        "active"
      );

    // ✅ CREATE STARTER SUBSCRIPTION
    const now =
      new Date();

    const expires =
      new Date();

    expires.setDate(
      expires.getDate() + 3650
    );

    const {
      error: subscriptionError
    } = await supabase

      .from("subscriptions")

      .insert({

        user_id:
          clerkId,

        plan_id:
          starterPlan.id,

        status:
          "active",

        source:
          "downgrade",

        starts_at:
          now.toISOString(),

        expires_at:
          expires.toISOString(),
      });

    if (
      subscriptionError
    ) {

      return new Response(

        JSON.stringify({

          success: false,

          error:
            subscriptionError.message,
        }),

        {
          status: 500,
          headers: {
            ...cors,
            "Content-Type":
              "application/json",
          },
        }
      );
    }

    // ✅ UPDATE USER
    await supabase

      .from("users")

      .update({

        plan:
          starterPlan.name,
      })

      .eq(
        "clerk_id",
        clerkId
      );

    // ✅ SEND DOWNGRADE EMAIL
    await fetch(
      "https://api.resend.com/emails",
      {
        method: "POST",

        headers: {
          Authorization:
            `Bearer ${Deno.env.get("RESEND_API_KEY")}`,

          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({

          from:
            "PlotPatta <noreply@plotpatta.com>",

          to:
            user.email,

          subject:
            "Your PlotPatta Plan Has Been Downgraded",

          html: `
  <div style="
    margin:0;
    padding:0;
    background:#f3f6fb;
    font-family:Arial,sans-serif;
  ">

    <div style="
      max-width:650px;
      margin:40px auto;
      background:#ffffff;
      border-radius:24px;
      overflow:hidden;
      box-shadow:0 12px 40px rgba(0,0,0,0.08);
    ">

      <!-- HERO -->
  <div style="
  background:linear-gradient(135deg,#F59E0B 0%,#F97316 100%);

  padding:48px 40px;
  color:#ffffff;
">

        <img
          src="https://res.cloudinary.com/dz6qkksvj/image/upload/w_160,h_48,c_fill,f_auto,q_auto/v1776766391/plotpatta-logo-removebg-preview_tvxfvw.png"
          alt="PlotPatta"
          style="
            height:42px;
            margin-bottom:24px;
          "
        />

        <h1 style="
          margin:0;
          font-size:34px;
          line-height:1.2;
          font-weight:700;
        ">
        Your Plan Has Been Updated

        </h1>

        <p style="
          margin-top:16px;
          font-size:16px;
          line-height:1.7;
          opacity:0.95;
          max-width:500px;
        ">
         Unfortunately, your premium subscription is no longer active and your account has been moved to the PlotPatta Starter plan.

You can still continue using PlotPatta, manage your listings, and connect with buyers using starter access features. However, some premium visibility, lead access, and promotional benefits are now limited.

We truly value having you on PlotPatta and would love to see you back on a premium plan to maximize your property reach and business growth.
          
        </p>

      </div>

      <!-- BODY -->
      <div style="padding:40px;">

        <p style="
          font-size:16px;
          color:#111827;
          margin-top:0;
        ">
          Hi <strong>${user.name || "User"}</strong>,
        </p>

        <p style="
          font-size:15px;
          color:#4B5563;
          line-height:1.8;
        ">
We understand plans and requirements can change over time. Your account has now been switched to the PlotPatta Starter plan with limited access features.

To continue enjoying premium property visibility, higher-quality leads, promotional benefits, and enhanced growth opportunities, we recommend upgrading back to a premium subscription anytime.

Our team is always here to help you grow faster with PlotPatta.
         
        </p>

        <!-- PLAN CARD -->
        <div style="
          margin-top:32px;
          border:1px solid #E5E7EB;
          border-radius:20px;
          overflow:hidden;
          background:#FAFBFF;
        ">

          <div style="
            background:#EEF2FF;
            padding:18px 24px;
            border-bottom:1px solid #E5E7EB;
          ">

            <h2 style="
              margin:0;
              font-size:22px;
              color:#312E81;
            ">
            ${starterPlan.name}
            </h2>

          </div>

          <div style="padding:28px;">

            <table width="100%" cellpadding="0" cellspacing="0">

              <tr>
                <td style="
                  padding:12px 0;
                  color:#6B7280;
                  font-size:14px;
                ">
                  Subscription Duration
                </td>

                <td style="
                  padding:12px 0;
                  text-align:right;
                  font-size:15px;
                  font-weight:600;
                  color:#111827;
                ">
                 Lifetime
                </td>
              </tr>

              <tr>
                <td style="
                  padding:12px 0;
                  color:#6B7280;
                  font-size:14px;
                ">
                  Property Listings
                </td>

                <td style="
                  padding:12px 0;
                  text-align:right;
                  font-size:15px;
                  font-weight:600;
                  color:#111827;
                ">
                50 Listings
                </td>
              </tr>

              <tr>
                <td style="
                  padding:12px 0;
                  color:#6B7280;
                  font-size:14px;
                ">
                  Lead Access
                </td>

                <td style="
                  padding:12px 0;
                  text-align:right;
                  font-size:15px;
                  font-weight:600;
                  color:#111827;
                ">
                 50
                </td>
              </tr>

              <tr>
                <td style="
                  padding:12px 0;
                  color:#6B7280;
                  font-size:14px;
                ">
                  Plan Status
                </td>

                <td style="
                  padding:12px 0;
                  text-align:right;
                ">
                  <span style="
                    background:#DCFCE7;
                    color:#166534;
                    padding:6px 12px;
                    border-radius:999px;
                    font-size:13px;
                    font-weight:700;
                  ">
              STARTER
                  </span>
                </td>
              </tr>

              <tr>
                <td style="
                  padding:12px 0;
                  color:#6B7280;
                  font-size:14px;
                ">
                  Expiry Date
                </td>

                <td style="
                  padding:12px 0;
                  text-align:right;
                  font-size:15px;
                  font-weight:600;
                  color:#111827;
                ">
                 No Expiry
                </td>
              </tr>

            </table>

          </div>

        </div>

<!-- PLAN FEATURES -->
<div style="margin-top:36px;">

  <h3 style="
    margin-bottom:18px;
    font-size:18px;
    color:#111827;
  ">
    Included In Your Plan
  </h3>

<table width="100%" cellpadding="0" cellspacing="0">

${
  (() => {

    try {

      let features = [];

      const parsed =
        typeof starterPlan.features === "string"
          ? JSON.parse(starterPlan.features)
          : starterPlan.features;

      if (
        typeof parsed === "object" &&
        parsed !== null
      ) {

        features = Object.entries(parsed).map(
          ([key, value]) => {

            const formattedKey =
              key
                .replace(/_/g, " ")
                .replace(/\b\w/g, (c) =>
                  c.toUpperCase()
                );

            let formattedValue = value;

            if (value === true) {
              formattedValue = "Yes";
            }

            else if (value === false) {
              formattedValue = "No";
            }

            return `${formattedKey}: ${formattedValue}`;
          }
        );

      }

      if (!features.length) {

        return `
          <tr>
            <td style="
              padding:10px 0;
              font-size:15px;
              color:#6B7280;
            ">
              No additional features available.
            </td>
          </tr>
        `;

      }

      return features
        .map(
          (feature) => `
            <tr>
              <td style="
                padding:10px 0;
                font-size:15px;
                color:#374151;
                line-height:1.7;
              ">
                ✅ ${feature}
              </td>
            </tr>
          `
        )
        .join("");

    } catch (err) {

      return `
        <tr>
          <td style="
            padding:10px 0;
            font-size:15px;
            color:#EF4444;
          ">
            Unable to load plan features.
          </td>
        </tr>
      `;

    }

  })()
}

</table>

</div>


        <!-- STATIC BENEFITS -->
        <div style="
          margin-top:36px;
          background:#F9FAFB;
          border:1px solid #E5E7EB;
          border-radius:18px;
          padding:24px;
        ">

          <h3 style="
            margin-top:0;
            margin-bottom:18px;
            font-size:18px;
            color:#111827;
          ">
            Why Premium Sellers Prefer PlotPatta
          </h3>

          <table width="100%" cellpadding="0" cellspacing="0">

            <tr>
              <td style="padding:10px 0;font-size:15px;color:#374151;">
                🚀 Higher Property Visibility Across Platform
              </td>
            </tr>

            <tr>
              <td style="padding:10px 0;font-size:15px;color:#374151;">
                📈 Better Lead Generation & Buyer Reach
              </td>
            </tr>

            <tr>
              <td style="padding:10px 0;font-size:15px;color:#374151;">
                🏆 Premium Branding & Trust Advantage
              </td>
            </tr>

            <tr>
              <td style="padding:10px 0;font-size:15px;color:#374151;">
                ⚡ Faster Property Promotion & Discovery
              </td>
            </tr>

            <tr>
              <td style="padding:10px 0;font-size:15px;color:#374151;">
                📊 Professional Dashboard & Lead Management
              </td>
            </tr>

          </table>

        </div>

        <!-- CTA -->
        <div style="
          margin-top:42px;
          text-align:center;
        ">

          <a
            href="https://plotpatta.com/packages"
            style="
              display:inline-block;
              background:linear-gradient(135deg,#4F46E5,#4338CA);
              color:#ffffff;
              text-decoration:none;
              padding:16px 30px;
              border-radius:14px;
              font-size:15px;
              font-weight:700;
              box-shadow:0 8px 20px rgba(79,70,229,0.25);
            "
          >
Upgrade to Premium
   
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

  <div style="margin-top:22px;">

    <!-- EMAIL -->
    <div style="
      margin-bottom:14px;
      display:flex;
      align-items:center;
    ">

      <img
        src="https://cdn-icons-png.flaticon.com/512/561/561127.png"
        width="17"
        height="17"
        style="margin-right:10px;"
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

    <!-- PHONE -->
    <div style="
      margin-bottom:14px;
      display:flex;
      align-items:center;
    ">

      <img
        src="https://cdn-icons-png.flaticon.com/512/724/724664.png"
        width="17"
        height="17"
        style="margin-right:10px;"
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

    <!-- WEBSITE -->
    <div style="
      margin-bottom:14px;
      display:flex;
      align-items:center;
    ">

      <img
        src="https://cdn-icons-png.flaticon.com/512/1006/1006771.png"
        width="17"
        height="17"
        style="margin-right:10px;"
      />

      <a
        href="https://plotpatta.com"
        style="
          color:#4F46E5;
          text-decoration:none;
          font-size:14px;
          font-weight:500;
        "
      >
        www.plotpatta.com
      </a>

    </div>

    <!-- LOCATION -->
    <div style="
      display:flex;
      align-items:flex-start;
    ">

      <img
        src="https://cdn-icons-png.flaticon.com/512/684/684908.png"
        width="17"
        height="17"
        style="
          margin-right:10px;
          margin-top:2px;
        "
      />

      <span style="
        color:#4B5563;
        font-size:14px;
        line-height:1.7;
      ">
        Jaipur, Rajasthan, India
      </span>

    </div>

  </div>

</div>


      </div>
<!-- FOOTER -->
 <div style=" background:#f9fafb; border-top:1px solid #e5e7eb; padding:26px 22px; text-align:center; ">
  <p style=" margin:0; font-size:13px; color:#9ca3af; line-height:1.9; "> © 2026 PlotPatta.com — All rights reserved.
   <br /> 
   Plot Milega, Yanhi Milega. 
   <br /> 
   Jaipur, Rajasthan, India </p> 
   </div>

    </div>

  </div>
  `,
        }),
      }
    );

    // ✅ SUCCESS
    return new Response(

      JSON.stringify({

        success: true,
      }),

      {
        headers: {
          ...cors,
          "Content-Type":
            "application/json",
        },
      }
    );

  } catch (error) {

    console.error(error);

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
    );
  }
});
