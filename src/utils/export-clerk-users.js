import dotenv from "dotenv";
import { createClerkClient } from "@clerk/backend";

dotenv.config();

console.log("Secret Key:", process.env.CLERK_SECRET_KEY);

const clerkClient = createClerkClient({
  secretKey: process.env.CLERK_SECRET_KEY,
});

const users = await clerkClient.users.getUserList({
  limit: 500,
});

console.log(`Found ${users.data.length} users`);