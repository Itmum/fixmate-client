// Every request to /api/auth/... (sign up, sign in, sign out, get session)
// is handled by Better Auth.
// "[...all]" is a catch-all route: it matches /api/auth/anything/here.

import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

export const { POST, GET } = toNextJsHandler(auth);
