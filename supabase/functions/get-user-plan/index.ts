
import { serve }
from "https://deno.land/std@0.168.0/http/server.ts";

import { createClient }
from "https://esm.sh/@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {

  if (req.method === "OPTIONS") {

    return new Response(
      "ok",
      { headers: cors }
    );
  }

  try {

    const {
      clerkId
    } = await req.json();

    const supabase =
      createClient(

        Deno.env.get(
          "SUPABASE_URL"
        )!,

        Deno.env.get(
          "SUPABASE_SERVICE_ROLE_KEY"
        )!
      );

    const {
      data: user,
      error
    } = await supabase

      .from("users")

      .select("plan")

      .eq(
        "clerk_id",
        clerkId
      )

      .single();

    if (
      error ||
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

    return new Response(

      JSON.stringify({

        success: true,

        plan:
          user.plan,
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
