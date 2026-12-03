import { NextResponse, type NextRequest } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

// Proxy runs BEFORE a page loads (Next.js 16 name for "middleware").
// Quick check: does the visitor have a Better Auth session cookie?
// No cookie → send them to /sign-in.
//
// This is only a fast first check. Each dashboard page still checks the
// real session and role on the server (see the dashboard pages).
export function proxy(request: NextRequest) {
  const sessionCookie = getSessionCookie(request);

  if (!sessionCookie) {
    return NextResponse.redirect(new URL("/sign-in", request.url));
  }

  return NextResponse.next(); // has a cookie → continue to the page
}

// Only run on dashboard pages
export const config = {
  matcher: ["/dashboard/:path*"],
};
