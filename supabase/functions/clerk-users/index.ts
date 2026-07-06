Deno.serve(async () => {
  const response = await fetch(
    "https://api.clerk.com/v1/users?limit=500",
    {
      headers: {
        Authorization: `Bearer ${Deno.env.get("CLERK_SECRET_KEY")}`,
      },
    }
  );

  const users = await response.json();

  return new Response(JSON.stringify(users), {
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
    },
  });
});