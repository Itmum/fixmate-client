import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

// Use at the top of a dashboard page (server only):
//   const user = await requireUser("customer");
//
// - not logged in → go to /sign-in
// - wrong role    → go to your own dashboard (a customer can't open /dashboard/admin)
// - otherwise     → returns the logged-in user
export async function requireUser(role?: "customer" | "technician" | "admin") {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/sign-in");
  }

  if (role && session.user.role !== role) {
    redirect(`/dashboard/${session.user.role}`);
  }

  return session.user;
}
