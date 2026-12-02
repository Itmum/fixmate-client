// Better Auth for the browser (sign up, sign in, sign out, current session).
// Docs: https://www.better-auth.com/docs/installation (Create Client Instance)

import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields } from "better-auth/client/plugins";
import type { auth } from "@/lib/auth";

export const authClient = createAuthClient({
  // No baseURL needed: the auth API runs on the same site (/api/auth)

  // Lets TypeScript know about our extra user fields (role, phone, area, bio)
  plugins: [inferAdditionalFields<typeof auth>()],
});

// Shortcuts so we can write: import { signUp } from "@/lib/auth-client"
export const { signIn, signUp, signOut, useSession } = authClient;
