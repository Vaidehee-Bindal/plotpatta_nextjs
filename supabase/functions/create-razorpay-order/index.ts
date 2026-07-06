import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import Razorpay from "npm:razorpay"

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
}

serve(async (req) => {

  // ✅ OPTIONS
  if (req.method === "OPTIONS") {

    return new Response(
      "ok",
      { headers: cors }
    )
  }

  try {

    // ✅ BODY
    const {
      amount,
      planName,
      planId,
      userId,
    } = await req.json()

    // ✅ VALIDATION
    if (
      !amount ||
      !planName ||
      !planId ||
      !userId
    ) {

      return new Response(

        JSON.stringify({
          success: false,
          error:
            "Missing required fields",
        }),

        {
          status: 400,
          headers: {
            ...cors,
            "Content-Type":
              "application/json",
          },
        }
      )
    }

    // ✅ RAZORPAY
    const razorpay =
      new Razorpay({

        key_id:
          Deno.env.get(
            "RAZORPAY_KEY_ID"
          )!,

        key_secret:
          Deno.env.get(
            "RAZORPAY_KEY_SECRET"
          )!,
      })

    // ✅ CREATE ORDER
    const order =
      await razorpay.orders.create({

        amount,

        currency:
          "INR",

        receipt:
          `receipt_${Date.now()}`,

        notes: {

          plan_id:
            planId,

          user_id:
            userId,

          plan_name:
            planName,
        },
      })

    // ✅ RESPONSE
    return new Response(

      JSON.stringify({

        success: true,

        order,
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
