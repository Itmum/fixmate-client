import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { requireUser } from "@/lib/session";

// Checks the login on every visit (see dashboard/layout.tsx)
export const instant = false;

export const metadata = {
  title: "Admin Dashboard | FixMate",
};

// Admin overview — shown at "/dashboard/admin"
export default async function AdminDashboardPage() {
  const user = await requireUser("admin"); // only admins can see this page

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Welcome, {user.name}</h1>
        <p className="mt-1 text-muted-foreground">
          Check new services, users and bookings across FixMate.
        </p>
      </div>

      <div className="flex flex-col items-center gap-3 rounded-xl border bg-card p-10 text-center">
        <ShieldCheck className="size-10 text-primary" />
        <h2 className="text-xl font-semibold">Services waiting for you</h2>
        <p className="text-muted-foreground">
          Approve new services so customers can book them.
        </p>
        <Link href="/dashboard/admin/services" className={buttonVariants()}>
          Manage Services
        </Link>
      </div>
    </div>
  );
}
