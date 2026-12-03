import Link from "next/link";
import { CalendarCheck } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { requireUser } from "@/lib/session";

// Checks the login on every visit (see dashboard/layout.tsx)
export const instant = false;

export const metadata = {
  title: "Customer Dashboard | FixMate",
};

// Customer overview — shown at "/dashboard/customer"
export default async function CustomerDashboardPage() {
  const user = await requireUser("customer"); // only customers can see this page

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Welcome, {user.name}</h1>
        <p className="mt-1 text-muted-foreground">
          Here you can follow your repair bookings.
        </p>
      </div>

      {/* Empty state — real bookings come in a later step */}
      <div className="flex flex-col items-center gap-3 rounded-xl border bg-card p-10 text-center">
        <CalendarCheck className="size-10 text-primary" />
        <h2 className="text-xl font-semibold">No bookings yet</h2>
        <p className="text-muted-foreground">
          Find a technician and book your first repair.
        </p>
        <Link href="/services" className={buttonVariants()}>
          Browse Services
        </Link>
      </div>
    </div>
  );
}
