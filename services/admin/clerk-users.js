import { createClerkClient } from "@clerk/backend";

const clerkClient = createClerkClient({
  secretKey: process.env.CLERK_SECRET_KEY,
});

export async function GET() {
  const users = await clerkClient.users.getUserList({
    limit: 500,
  });

  return Response.json(users.data);
}


