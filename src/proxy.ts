import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "@/lib/auth";

// Proxy runs BEFORE a page loads (Next.js 16 name for "middleware").
// Docs: https://nextjs.org/docs/app/api-reference/file-conventions/proxy
//
// It guards these pages (see "matcher" at the bottom):
//   /dashboard/...  → must be logged in, and only YOUR role's dashboard
//   /sign-in, /sign-up → only for logged-OUT visitors
export async function proxy(request: NextRequest) {
  // Ask Better Auth who is visiting (null = not logged in)
  const session = await auth.api.getSession({ headers: request.headers });
  const path = request.nextUrl.pathname; // e.g. "/dashboard/admin/users"

  // ---------- 1. Sign in / Sign up pages ----------
  if (path === "/sign-in" || path === "/sign-up") {
    // Already logged in → no need to sign in again, go to your dashboard
    if (session) {
      return NextResponse.redirect(new URL(`/dashboard/${session.user.role}`, request.url));
    }
    return NextResponse.next(); // logged out → show the form
  }

  // ---------- 2. Dashboard pages ----------
  // Not logged in → go to sign in (and remember where you wanted to go)
  if (!session) {
    return NextResponse.redirect(new URL(`/sign-in?redirect=${path}`, request.url));
  }

  const role = session.user.role; // "customer", "technician" or "admin"

  // "/dashboard/admin/users".split("/") → ["", "dashboard", "admin", "users"]
  // so the part at index 2 is the dashboard folder ("admin")
  const folder = path.split("/")[2];

  // Just "/dashboard" → open your own dashboard
  if (!folder) {
    return NextResponse.redirect(new URL(`/dashboard/${role}`, request.url));
  }

  // A role folder that is not yours (e.g. a customer opening /dashboard/admin)
  // → send them back to their own dashboard
  const roleFolders = ["customer", "technician", "admin"];
  if (roleFolders.includes(folder) && folder !== role) {
    return NextResponse.redirect(new URL(`/dashboard/${role}`, request.url));
  }

  return NextResponse.next(); // all good → show the page
}

// Which addresses the proxy runs on (all other pages skip it)
export const config = {
  matcher: ["/dashboard/:path*", "/sign-in", "/sign-up"],
};
