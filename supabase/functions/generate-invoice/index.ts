import { serve }
from "https://deno.land/std@0.168.0/http/server.ts";

import { createClient }
from "https://esm.sh/@supabase/supabase-js@2";
import { Buffer }
from "node:buffer";

import PDFDocument
from "npm:pdfkit";

const corsHeaders = {

  "Access-Control-Allow-Origin": "*",

  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

// PDF BUFFER HELPER

async function getPdfBuffer(
  doc,
) {

  return await new Promise(

    (
      resolve,
      reject
    ) => {

      const chunks = [];

      doc.on(
        "data",

        (chunk) => {

          chunks.push(
            chunk
          );
        }
      );

      doc.on(
        "end",

        () => {

          const pdfBuffer =
            Buffer.concat(
              chunks
            );

          resolve(
            pdfBuffer
          );
        }
      );

      doc.on(
        "error",

        reject
      );

      doc.end();
    }
  );
}

serve(async (req) => {

  if (req.method === "OPTIONS") {

    return new Response(
      "ok",
      {
        headers:
          corsHeaders,
      }
    );
  }

  try {

 const {

  clerkId,

  customerName,

  customerEmail,

  planName,

  amount,

  paymentMethod,

  paymentId,

  source,

  billingName,

  billingAddress,

  city,

  state,

  pincode,

  gstNumber,

} = await req.json();

   console.log(
  "REQUEST BODY:",
  {

    clerkId,

    customerName,

    customerEmail,

    planName,

    amount,

    paymentMethod,

    paymentId,

    source,

    billingName,

    billingAddress,

    city,

    state,

    pincode,

    gstNumber,
  }
);

    // SUPABASE

    const supabase =
      createClient(

        Deno.env.get(
          "SUPABASE_URL"
        )!,

        Deno.env.get(
          "SUPABASE_SERVICE_ROLE_KEY"
        )!
      );

    // INVOICE NUMBER

    const invoiceNumber =
      `PP-${Date.now()}`;

    // GST

    const baseAmount =
      Number(amount);

    const gst =
      baseAmount * 0.18;

    const total =
      baseAmount + gst;

    const cgst =
      gst / 2;

    const sgst =
      gst / 2;

    // PDF

    const doc =
      new PDFDocument({

        margin: 40,

        size: "A4",
      });

    // HEADER

    doc

      .rect(
        0,
        0,
        700,
        110
      )

      .fill("#1F4B43");

    // LOGO

    // LOGO

try {
  const logoRes = await fetch(
    "https://ik.imagekit.io/cv5qosgew/plotpatta-logo-removebg-preview_tvxfvw.jpg"
  );

  const logoArrayBuffer = await logoRes.arrayBuffer();

  const logoBuffer = Buffer.from(logoArrayBuffer);

  doc.image(
    logoBuffer,
    40,
    20,
    {
      width: 140,
    }
  );

} catch (err) {
  console.log("Logo load failed:", err);
}

    // TITLE

    doc

      .fillColor(
        "white"
      )

      .fontSize(14)

      .text(
        "TAX INVOICE",
        40,
        85
      );

    // RESET

    doc.fillColor(
      "black"
    );

    // INVOICE DETAILS

    doc

      .fontSize(18)

      .text(

        `Invoice #${invoiceNumber}`,

        40,

        140
      );

    doc

      .fontSize(12)

      .text(

        `Date: ${new Date().toLocaleDateString()}`,

        400,

        145
      );

    // BILL TO

  // ======================
// BILL TO
// ======================

doc

  .fontSize(15)

  .fillColor(
    "#1F4B43"
  )

  .font(
    "Helvetica-Bold"
  )

  .text(
    "Bill To",
    40,
    175
  );

doc

  .moveDown(0.5)

  .fillColor(
    "#111827"
  )

  .fontSize(11)

  .font(
    "Helvetica"
  )

  .text(
    billingName ||
    customerName,

    40,

    200
  );

if (
  billingAddress
) {

  doc.text(

    billingAddress,

    40,

    218,

    {
      width: 260,
    }
  );
}

doc.moveDown(0.3);

doc.text(

  `${city || ""}, ${state || ""} - ${pincode || ""}`
);

doc.text(

  customerEmail,

  40,

  272
);

if (gstNumber) {

  doc

    .font(
      "Helvetica-Bold"
    )

    .text(

      `GSTIN: ${gstNumber}`,

      40,

      290
    );
}
   // INVOICE TABLE

// ======================
// INVOICE TABLE
// ======================

const tableTop = 330;

const itemX = 50;
const detailsX = 250;
const amountX = 455;

// TABLE HEADER BG

doc
  .rect(
    40,
    tableTop,
    520,
    38
  )
  .fill("#1F4B43");

// TABLE HEADER TEXT

doc
  .fillColor("white")
  .fontSize(11)
  .font("Helvetica-Bold")

  .text(
    "Particulars",
    itemX,
    tableTop + 13
  )

  .text(
    "Details",
    detailsX,
    tableTop + 13
  )

  .text(
    "Amount",
    amountX,
    tableTop + 13
  );

// RESET COLOR

doc.fillColor("black");

// TABLE ROWS

const rows = [

  [
    "Package Subscription",
    `${planName}`,
    `Rs. ${baseAmount.toFixed(2)}`
  ],

  [
    "CGST",
    "9%",
    `Rs. ${cgst.toFixed(2)}`
  ],

  [
    "SGST",
    "9%",
    `Rs. ${sgst.toFixed(2)}`
  ],
];

let currentY = tableTop + 38;

// DRAW ROWS

rows.forEach((row, index) => {

  // Alternate row bg

  if (index % 2 === 0) {

    doc
      .rect(
        40,
        currentY,
        520,
        42
      )
      .fill("#F9FAFB");

  } else {

    doc
      .rect(
        40,
        currentY,
        520,
        42
      )
      .fill("#FFFFFF");
  }

  // Row border

  doc
    .rect(
      40,
      currentY,
      520,
      42
    )
    .strokeColor("#E5E7EB")
    .stroke();

  // Row content

  doc
    .fillColor("#111827")
    .fontSize(10.5)
    .font("Helvetica")

    .text(
      row[0],
      itemX,
      currentY + 14,
      {
        width: 170,
      }
    )

    .text(
      row[1],
      detailsX,
      currentY + 14,
      {
        width: 150,
      }
    );

  doc
    .font("Helvetica-Bold")

    .text(
      row[2],
      amountX,
      currentY + 14
    );

  currentY += 42;
});

// ======================
// TOTAL BOX
// ======================

doc
  .roundedRect(
    330,
    currentY + 22,
    230,
    75,
    10
  )
  .fill("#ECFDF5");

// TOTAL LABEL

doc
  .fillColor("#065F46")
  .fontSize(12)
  .font("Helvetica")

  .text(
    "Total Amount Paid",
    350,
    currentY + 42
  );

// TOTAL VALUE

doc
  .fontSize(20)
  .font("Helvetica-Bold")

  .text(
    `Rs. ${total.toFixed(2)}`,
    350,
    currentY + 58
  );

// GST NOTE

doc
  .fontSize(8)
  .fillColor("#6B7280")
  .font("Helvetica")

  .text(
    "Inclusive of CGST & SGST",
    350,
    currentY + 82
  );

// PAYMENT INFO

// PAYMENT INFO

doc
  .fillColor("#111827")
  .fontSize(11)
  .font("Helvetica")
  .text(
    `Payment Method: ${paymentMethod}`,
    40,
    currentY + 105
  )

  .moveDown(0.4)

  .text(
    `Transaction ID: ${paymentId}`
  );

// TERMS

doc
  .moveDown(1)

  .fillColor("#1F4B43")
  .fontSize(12)
  .font("Helvetica-Bold")
  .text("Terms & Conditions");

doc
  .moveDown(0.3)

  .fillColor("#4B5563")
  .fontSize(8.5)
  .font("Helvetica")

  .text(
    "• Builder projects go live within 24-48 hours after receiving complete details.",
    {
      width: 500,
      lineGap: 2,
    }
  )

  .moveDown(0.2)

  .text(
    "• Creatives and reels are delivered within 7 working days after client approvals.",
    {
      width: 500,
      lineGap: 2,
    }
  )

  .moveDown(0.2)

  .text(
    "• No refunds applicable after successful payment.",
    {
      width: 500,
      lineGap: 2,
    }
  );

// FOOTER

doc
  .strokeColor("#D1D5DB")
  .moveTo(40, 730)
  .lineTo(560, 730)
  .stroke();

doc
  .fontSize(8.5)
  .fillColor("#6B7280")
  .font("Helvetica")

.text(
  "NextWave Plotpatta Soft Tech Solution Pvt Limited",
  40,
  742
)

.text(
  "GSTIN: 08ABCDE1234F1Z5",
  40,
  754
)

.text(
  "Jaipur, Rajasthan, India",
  40,
  766
)

.text(
  "contact@plotpatta.com | www.plotpatta.com",
  40,
  778
  
)
.text(
  "This is a computer generated invoice and does not require a signature.",
  40,
  790

);

    // PDF BUFFER

    const pdfBytes =
      await getPdfBuffer(
        doc
      );

    const fileName =
      `${invoiceNumber}.pdf`;

    // UPLOAD PDF

    const {

      error: uploadError

    } = await supabase

      .storage

      .from("invoices")

      .upload(

        fileName,

        pdfBytes,

        {
          contentType:
            "application/pdf",
        }
      );

    if (uploadError) {

      console.error(
        "UPLOAD ERROR:",
        uploadError
      );

      throw uploadError;
    }

    // PUBLIC URL

    const {

      data: publicUrlData

    } = supabase.storage

      .from("invoices")

      .getPublicUrl(
        fileName
      );

    console.log(
      "PUBLIC URL:",
      publicUrlData.publicUrl
    );

    // SAVE DB

    const {

      data: invoiceInsert,

      error: insertError

    } = await supabase

      .from("invoices")

      .insert({

        billing_name:
  billingName,

billing_address:
  billingAddress,

billing_city:
  city,

billing_state:
  state,

billing_pincode:
  pincode,

gst_number:
  gstNumber,

        invoice_number:
          invoiceNumber,

        clerk_id:
          clerkId,

        customer_name:
          customerName,

        customer_email:
          customerEmail,

        plan_name:
          planName,

        amount_paise:
          Math.round(
            total * 100
          ),

        payment_method:
          paymentMethod,

        payment_id:
          paymentId,

        source,

        pdf_url:
          publicUrlData.publicUrl,
      })

      .select()

      .single();

    if (insertError) {

      console.error(
        "INVOICE INSERT ERROR:",
        insertError
      );

      throw insertError;
    }

    console.log(
      "INVOICE INSERTED:",
      invoiceInsert
    );

    return new Response(

      JSON.stringify({

        success: true,

        pdf_url:
          publicUrlData.publicUrl,
      }),

      {
        headers: {
          ...corsHeaders,

          "Content-Type":
            "application/json",
        },
      }
    );

  } catch (error) {

    console.error(
      "GENERATE INVOICE ERROR:",
      error
    );

    return new Response(

      JSON.stringify({

        success: false,

        error:
          error.message,
      }),

      {
        status: 500,

        headers: {
          ...corsHeaders,

          "Content-Type":
            "application/json",
        },
      }
    );
  }
});