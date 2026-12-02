// Better Auth setup (runs on the server only).
// Docs: https://www.better-auth.com/docs/installation
//       https://www.better-auth.com/docs/adapters/mongo

import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { MongoClient } from "mongodb";

// Connect to the same MongoDB database as our Express server
const client = new MongoClient(process.env.MONGODB_URI as string);
const db = client.db(process.env.DB_NAME);

export const auth = betterAuth({
  // Better Auth saves users in the "user" collection (and creates "session" and "account" too)
  database: mongodbAdapter(db, { client }),

  // Sign up / sign in with email + password
  emailAndPassword: {
    enabled: true,
  },

  // nextCookies lets server actions set the login cookie. Keep it LAST in the list.
  plugins: [nextCookies()],
});
