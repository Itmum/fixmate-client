// Better Auth setup (runs on the server only).
// Docs: https://www.better-auth.com/docs/installation
//       https://www.better-auth.com/docs/adapters/mongo

import { betterAuth } from "better-auth";
import { APIError } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { MongoClient } from "mongodb";
import { attachDatabasePool } from "@vercel/functions";

// Connect to the same MongoDB database as our Express server
const client = new MongoClient(process.env.MONGODB_URI as string);

// Vercel helper: closes idle database connections properly before Vercel
// pauses the app. Docs: https://vercel.com/docs/functions/functions-api-reference/vercel-functions-package
attachDatabasePool(client);

// Connect FIRST and wait until it's done, before Better Auth starts.
// Why: otherwise Better Auth opens the connection in the background, Vercel may
// pause the app in the middle of it, and the MongoDB client stays broken
// ("Topology is closed"). Skipped during "next build" (no database needed there).
if (process.env.NEXT_PHASE !== "phase-production-build") {
  await client.connect();
}

const db = client.db(process.env.DB_NAME);

export const auth = betterAuth({
  // Better Auth saves users in the "user" collection (and creates "session" and "account" too)
  database: mongodbAdapter(db, { client }),

  // Sign up / sign in with email + password
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6, // the assignment asks for 6 (Better Auth's default is 8)
  },

  // "Continue with Google" — Docs: https://www.better-auth.com/docs/authentication/google
  // The keys come from Google Cloud Console → Credentials (saved in .env.local)
  // New Google users get the role "customer" (see databaseHooks below).
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },

  // Extra fields saved on every user (besides name, email, image)
  user: {
    additionalFields: {
      // "customer" | "technician" | "admin"
      role: { type: "string", input: true, defaultValue: "customer" },
      // Filled in later on the Update Profile page
      phone: { type: "string", input: true, required: false },
      area: { type: "string", input: true, required: false },
      bio: { type: "string", input: true, required: false },
    },
  },

  // Code that runs right before Better Auth writes a user to the database
  databaseHooks: {
    user: {
      create: {
        // SECURITY: anyone can send role: "admin" with a hand-made request,
        // so the server decides: "technician" stays, everything else becomes "customer".
        // (The admin account is created manually in the database.)
        before: async (user) => {
          const role = user.role === "technician" ? "technician" : "customer";
          return { data: { ...user, role } };
        },
      },
      update: {
        // Users can update their profile, but never their own role
        before: async (data) => {
          if (data.role !== undefined) {
            throw new APIError("FORBIDDEN", { message: "You cannot change your role" });
          }
        },
      },
    },
  },

  // nextCookies lets server actions set the login cookie. Keep it LAST in the list.
  plugins: [nextCookies()],
});
