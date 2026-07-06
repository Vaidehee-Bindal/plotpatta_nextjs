import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { Resend } from "npm:resend"

const resend = new Resend(
  Deno.env.get("RESEND_API_KEY")
)

serve(async (req) => {

  try {

    const body =
      await req.json()

    const user =
      body.record

    if (!user?.email) {

      return new Response(
        "No email",
        { status: 400 }
      )
    }

    const emailResponse =
      await resend.emails.send({

        from:
          "PlotPatta Support <noreply@plotpatta.com>",

        to: [user.email],

        subject:
          "Welcome to PlotPatta.com — Plot Milega, Yanhi Milega!",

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
    #4F46E5,
    #06B6D4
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
    font-size:32px;
    line-height:1.2;
    color:white;
    font-weight:700;
  ">
    Welcome to PlotPatta.com 🚀
  </h1>

  <p style="
    margin-top:14px;
    color:rgba(255,255,255,0.92);
    font-size:16px;
    line-height:1.7;
  ">
    Plot Milega, Yanhi Milega.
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
    margin-bottom:24px;
  ">
    Thank you for joining
    <strong>
      PlotPatta
    </strong> — India’s growing platform for buying, selling, and discovering plots and real estate opportunities.

    Whether you're a buyer, seller, broker, or builder, PlotPatta helps you connect, explore, and grow faster.
  </p>

<!-- STARTER PLAN -->

<div style="
  background:#eef6ff;
  border:1px solid #bfdbfe;
  border-radius:18px;
  padding:24px;
  margin-bottom:30px;
">

  <h3 style="
    margin-top:0;
    margin-bottom:16px;
    font-size:18px;
    color:#1e3a8a;
  ">
    🎉 Complimentary Starter Access Included
  </h3>

  <p style="
    margin:0;
    font-size:15px;
    line-height:1.8;
    color:#374151;
  ">

    Your account has been activated with
    <strong>
      PlotPatta Starter
    </strong>
    at no additional cost.

    <br /><br />

    You can now:
    <br />
    • Post up to 10 property listings
    <br />
    • Receive buyer enquiries and leads
    <br />
    • Access your seller dashboard instantly

    <br /><br />

    As your business grows, you can upgrade anytime to unlock premium visibility and advanced lead features.

  </p>

</div>

  <!-- FEATURES -->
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
      What you can do on PlotPatta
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
          ✅ Buy and explore verified plots
        </td>
      </tr>

      <tr>
        <td style="
          padding-bottom:14px;
          font-size:15px;
          color:#374151;
        ">
          ✅ Sell and showcase your properties
        </td>
      </tr>

      <tr>
        <td style="
          padding-bottom:14px;
          font-size:15px;
          color:#374151;
        ">
          ✅ Manage leads and enquiries
        </td>
      </tr>

      <tr>
        <td style="
          padding-bottom:14px;
          font-size:15px;
          color:#374151;
        ">
          ✅ Grow your brokerage or real estate business
        </td>
      </tr>

      <tr>
        <td style="
          font-size:15px;
          color:#374151;
        ">
          ✅ Access premium listing features and plans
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
      href="https://plotpatta.com/dashboard"
      style="
        background:#4F46E5;
        color:white;
        text-decoration:none;
        padding:16px 28px;
        border-radius:14px;
        display:inline-block;
        font-size:16px;
        font-weight:600;
        box-shadow:
        0 8px 20px rgba(79,70,229,0.25);
      "
    >
      Open Dashboard
    </a>

  </div>

<!-- SUPPORT -->

<div style="
  margin-top:42px;
  padding-top:28px;
  border-top:1px solid #e5e7eb;
">

  <p style="
    margin:0 0 10px;
    font-size:15px;
    color:#111827;
    font-weight:600;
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

  <!-- CONTACT INFO -->

  <div style="
    margin-top:18px;
  ">
  
<div style="
  margin-bottom:12px;
  display:flex;
  align-items:center;
">

  <img
    src="https://cdn-icons-png.flaticon.com/512/561/561127.png"
    width="16"
    height="16"
    style="
      vertical-align:middle;
      margin-right:8px;
    "
  />

  <a
    href="mailto:contact@plotpatta.com"
    style="
      color:#4F46E5;
      text-decoration:none;
      font-weight:500;
    "
  >
    contact@plotpatta.com
  </a>

</div>

<div style="
  margin-bottom:12px;
  display:flex;
  align-items:center;
">

  <img
    src="https://cdn-icons-png.flaticon.com/512/724/724664.png"
    width="16"
    height="16"
    style="
      vertical-align:middle;
      margin-right:8px;
    "
  />

  <a
    href="tel:+918955665566"
    style="
      color:#4F46E5;
      text-decoration:none;
      font-weight:500;
    "
  >
    +91 8955665566
  </a>

</div>

<div style="
  display:flex;
  align-items:center;
">

  <img
    src="https://cdn-icons-png.flaticon.com/512/1006/1006771.png"
    width="16"
    height="16"
    style="
      vertical-align:middle;
      margin-right:8px;
    "
  />

  <a
    href="https://plotpatta.com"
    style="
      color:#4F46E5;
      text-decoration:none;
      font-weight:500;
    "
  >
    plotpatta.com
  </a>

</div>

  </div>

  <!-- SOCIALS -->

  <div style="
    margin-top:28px;
  ">

<p style="
  margin:0 0 14px;
  font-size:14px;
  color:#111827;
  font-weight:600;
">
  Follow Us
</p>

<div>

  <a
    href="https://instagram.com/plotpatta"
    style="
      text-decoration:none;
      margin-right:14px;
    "
  >
    <img
      src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png"
      width="28"
      height="28"
    />
  </a>

  <a
    href="https://facebook.com/plotpatta"
    style="
      text-decoration:none;
      margin-right:14px;
    "
  >
    <img
      src="https://cdn-icons-png.flaticon.com/512/733/733547.png"
      width="28"
      height="28"
    />
  </a>

  <a
    href="https://linkedin.com/company/plotpatta"
    style="
      text-decoration:none;
      margin-right:14px;
    "
  >
    <img
      src="https://cdn-icons-png.flaticon.com/512/3536/3536505.png"
      width="28"
      height="28"
    />
  </a>

  <a
    href="https://x.com/plotpatta"
    style="
      text-decoration:none;
    "
  >
    <img
      src="https://cdn-icons-png.flaticon.com/512/5968/5968830.png"
      width="28"
      height="28"
    />
  </a>

</div>

  </div>

</div>


</div>

<!-- FOOTER -->
<div style="
  background:#f9fafb;
  border-top:1px solid #e5e7eb;
  padding:22px;
  text-align:center;
">

  <p style="
    margin:0;
    font-size:13px;
    color:#9ca3af;
    line-height:1.7;
  ">
    © 2026 PlotPatta. All rights reserved.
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

    return new Response(

      JSON.stringify({
        success: true,
      }),

      {
        headers: {
          "Content-Type":
            "application/json",
        },
      }
    )

  } catch (error) {

    return new Response(

      JSON.stringify({
        success: false,
        error:
          error.message,
      }),

      {
        status: 500,
      }
    )
  }
})