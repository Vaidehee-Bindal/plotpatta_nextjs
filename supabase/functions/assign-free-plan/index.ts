import { serve }
from "https://deno.land/std@0.168.0/http/server.ts";

import { createClient }
from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {

  // ✅ OPTIONS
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
      planId
    } = await req.json();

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
            ...corsHeaders,
            "Content-Type":
              "application/json",
          },
        }
      );
    }

    // ✅ FETCH PLAN
    const {
      data: plan,
      error: planError
    } = await supabase

      .from("plans")

      .select("*")

      .eq(
        "id",
        planId
      )

      .single();

    if (
      planError ||
      !plan
    ) {

      return new Response(

        JSON.stringify({

          success: false,

          error:
            "Plan not found",
        }),

        {
          status: 404,

          headers: {
            ...corsHeaders,
            "Content-Type":
              "application/json",
          },
        }
      );
    }

    // ✅ CHECK EXISTING PLAN
    if (
      user.plan ===
      plan.name
    ) {

      return new Response(

        JSON.stringify({

          success: false,

          error:
            "You are already on this plan",
        }),

        {
          status: 400,

          headers: {
            ...corsHeaders,
            "Content-Type":
              "application/json",
          },
        }
      );
    }

    // ✅ CANCEL OLD SUBSCRIPTIONS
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

    // ✅ CREATE NEW SUBSCRIPTION
    const now =
      new Date();

    const expires =
      new Date();

    expires.setDate(
      expires.getDate() + 3650
    );

    const {
      error:
        subscriptionError
    } = await supabase

      .from("subscriptions")

      .insert({

        user_id:
          clerkId,

        plan_id:
          plan.id,

        status:
          "active",

        source:
          "free",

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
            ...corsHeaders,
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
          plan.name,
      })

      .eq(
        "clerk_id",
        clerkId
      );

    // ✅ SUCCESS
    return new Response(

      JSON.stringify({

        success: true,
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
          ...corsHeaders,
          "Content-Type":
            "application/json",
        },
      }
    );
  }
});
