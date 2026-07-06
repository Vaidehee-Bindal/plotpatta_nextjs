import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {

  // Handle OPTIONS
  if (req.method === "OPTIONS") {
    return new Response("ok", {
      headers: corsHeaders,
    });
  }

  try {

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    const authHeader =
      req.headers.get("Authorization");

    if (!authHeader) {

      return Response.json(
        {
          success: false,
          message: "Unauthorized",
        },
        {
          headers: corsHeaders,
        }
      );
    }

    // Clerk User
 const token = authHeader.replace(
  "Bearer ",
  ""
);

const payload = JSON.parse(
  atob(token.split(".")[1])
);

const clerkId = payload.sub;

    // User
    const {
      data: user,
    } = await supabase
      .from("users")
      .select("*")
      .eq("clerk_id", clerkId)
      .single();

    // Subscription
    const {
  data: subscription,
  error: subscriptionError,
} = await supabase
  .from("subscriptions")
  .select(`
    *,
    plans (*)
  `)
  .eq("user_id", clerkId)
  .eq("status", "active")
  .order("created_at", {
    ascending: false,
  })
  .limit(1)
  .maybeSingle();

console.log(
  "SUBSCRIPTION:",
  subscription
);

console.log(
  "SUB ERROR:",
  subscriptionError
);

    if (!subscription) {

      return Response.json(
        {
          success: true,
          subscription: null,
          user,
        },
        {
          headers: corsHeaders,
        }
      );
    }

    // Remaining Days
    const remainingDays = Math.max(
      0,
      Math.ceil(
        (
          new Date(subscription.expires_at)
            .getTime() -
          Date.now()
        ) / 86400000
      )
    );

    return Response.json(
      {
        success: true,

        user,

        subscription: {
          ...subscription,
          remaining_days:
            remainingDays,
        },
      },
      {
        headers: corsHeaders,
      }
    );

  } catch (error) {

    return Response.json(
      {
        success: false,
        message: error.message,
      },
      {
        headers: corsHeaders,
      }
    );
  }
});