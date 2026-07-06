import { serve } from "https://deno.land/std/http/server.ts";

serve(async (req) => {
  try {
    const body = await req.json();

    console.log("BODY:", body);

    const {
      owner_email,
      owner_name,
      property_title,
      applicant_name,
      applicant_phone,
      applicant_email,
      message,
    } = body;

    console.log("OWNER EMAIL:", owner_email);

    const resendKey = Deno.env.get("RESEND_API_KEY");

    console.log("HAS RESEND KEY:", !!resendKey);

    const response = await fetch(
      "https://api.resend.com/emails",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          from: "PlotPatta <noreply@plotpatta.com>",

          to: owner_email,

          subject: `New Buyer Enquiry for ${property_title}`,
html: `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
</head>

<body style="margin:0;padding:20px;background:#f5f5f5;font-family:Arial,sans-serif;">

<table width="650" align="center" cellpadding="0" cellspacing="0" bgcolor="#ffffff" style="border:1px solid #dcdcdc;">

<tr>
<td height="5" bgcolor="#16a34a"></td>
</tr>

<tr>
<td align="center" style="padding:25px;">
<h1 style="margin:0;color:#0b74b8;font-size:34px;font-weight:normal;">
Property Enquiry Response
</h1>
</td>
</tr>

<tr>
<td style="padding:20px 30px;">

<table width="100%" cellpadding="0" cellspacing="0">

<tr>

<td width="50%" valign="top">

<p style="margin:0;font-size:15px;color:#333;">
Dear ${owner_name},
</p>

<p style="font-size:16px;line-height:24px;color:#333;">
A buyer has shown interest in your property listing:
</p>

<p style="font-size:22px;font-weight:bold;color:#111;margin-top:10px;">
${property_title}
</p>

</td>

<td width="50%" valign="top">

<p style="font-size:15px;line-height:24px;color:#333;">
We have matched a buyer with your property and shared the enquiry details below.
</p>

</td>

</tr>

</table>

</td>
</tr>

<tr>
<td style="border-top:1px solid #dcdcdc;padding:30px;" align="center">

<h2 style="margin-top:0;color:#0b74b8;font-weight:normal;">
Contact the Buyer Now
</h2>

<p style="font-size:28px;font-weight:bold;color:#111;margin:10px 0;">
${applicant_name}
</p>

<p style="margin:8px 0;">
<a href="mailto:${applicant_email}"
style="color:#0b74b8;font-size:18px;text-decoration:none;">
${applicant_email}
</a>
</p>

<p style="margin:8px 0;">
<a href="tel:${applicant_phone}"
style="color:#0b74b8;font-size:22px;text-decoration:none;">
${applicant_phone}
</a>
</p>

<p style="font-size:16px;color:#16a34a;font-weight:bold;">
Verified Buyer
</p>

<table cellpadding="0" cellspacing="0" border="0">
<tr>
<td bgcolor="#2d89ef" style="padding:14px 45px;">
<a href="mailto:${applicant_email}"
style="color:#ffffff;text-decoration:none;font-size:18px;font-weight:bold;">
Send Mail
</a>
</td>
</tr>
</table>

</td>
</tr>

<tr>
<td style="border-top:1px solid #dcdcdc;padding:25px 30px;">

<h3 style="margin-top:0;color:#111;">
Buyer's Message
</h3>

<p style="font-size:15px;line-height:24px;color:#444;">
${message}
</p>

</td>
</tr>

<tr>
<td bgcolor="#fafafa"
style="border-top:1px solid #dcdcdc;padding:20px;text-align:center;">

<p style="margin:0;color:#666;font-size:12px;">
© 2026 PlotPatta.com
</p>

<p style="margin-top:8px;color:#888;font-size:12px;">
Plot Milega, Yahin Milega!
</p>

</td>
</tr>

</table>

</body>
</html>
`
        }),
      }
    );

    const data = await response.json();

    console.log("RESEND RESPONSE:", data);

    return new Response(
      JSON.stringify(data),
      {
        status: 200,
      }
    );

  } catch (err) {

    console.log("ERROR:", err);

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