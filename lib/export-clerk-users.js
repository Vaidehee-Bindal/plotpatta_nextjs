import dotenv from "dotenv";
import { createClerkClient } from "@clerk/backend";

dotenv.config();


const clerkClient = createClerkClient({
  secretKey: process.env.CLERK_SECRET_KEY,
});

const users = await clerkClient.users.getUserList({
  limit: 500,
});



