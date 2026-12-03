import Link from "next/link";
import { CalendarCheck, CircleCheck, Wrench } from "lucide-react";
import { StatCard } from "@/components/stat-card";
import { buttonVariants } from "@/components/ui/button";
import { requireUser } from "@/lib/session";
import type { Booking } from "@/lib/types";

// Checks the login on every visit (see dashboard/layout.tsx)
export const instant = false;

export const metadata = {
  title: "Customer Dashboard | FixMate",
};

// Customer overview — shown at "/dashboard/customer"
export default async function CustomerDashboardPage() {
  const user = await requireUser("customer"); // only customers can see this page

  // Same data as the My Bookings page
  const res = await fetch(
    `${process.env.API_URL}/api/bookings/my?email=${encodeURIComponent(user.email)}`
  );
  const bookings: Booking[] = await res.json();

  // Count the bookings for each card
  const activeStatuses = ["requested", "accepted", "in-progress"];
  const activeJobs = bookings.filter((booking) => activeStatuses.includes(booking.status)).length;
  const completedJobs = bookings.filter((booking) => booking.status === "completed").length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Welcome, {user.name}</h1>
        <p className="mt-1 text-muted-foreground">
          Here you can follow your repair bookings.
        </p>
      </div>

      {/* 1 card per row on phones, 3 on bigger screens */}
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard title="Total Requests" value={bookings.length} icon={CalendarCheck} />
        <StatCard title="Active Jobs" value={activeJobs} icon={Wrench} />
        <StatCard title="Completed Jobs" value={completedJobs} icon={CircleCheck} />
      </div>

      <div className="flex flex-wrap gap-3">
        <Link href="/dashboard/customer/bookings" className={buttonVariants()}>
          View My Bookings
        </Link>
        <Link href="/services" className={buttonVariants({ variant: "outline" })}>
          Browse Services
        </Link>
      </div>
    </div>
  );
}
