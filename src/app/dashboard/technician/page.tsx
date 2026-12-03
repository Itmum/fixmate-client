import Link from "next/link";
import { BadgeCheck, ClipboardList, Inbox } from "lucide-react";
import { StatCard } from "@/components/stat-card";
import { buttonVariants } from "@/components/ui/button";
import { requireUser } from "@/lib/session";
import type { Booking, Service } from "@/lib/types";

// Checks the login on every visit (see dashboard/layout.tsx)
export const instant = false;

export const metadata = {
  title: "Technician Dashboard | FixMate",
};

// Technician overview — shown at "/dashboard/technician"
export default async function TechnicianDashboardPage() {
  const user = await requireUser("technician"); // only technicians can see this page
  const email = encodeURIComponent(user.email);

  // Same data as the My Services and Booking Requests pages
  const servicesRes = await fetch(`${process.env.API_URL}/api/my-services?email=${email}`);
  const services: Service[] = await servicesRes.json();

  const bookingsRes = await fetch(`${process.env.API_URL}/api/bookings/technician?email=${email}`);
  const bookings: Booking[] = await bookingsRes.json();

  // Count for each card
  const approvedServices = services.filter((service) => service.approvalStatus === "approved").length;
  const pendingRequests = bookings.filter((booking) => booking.status === "requested").length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Welcome, {user.name}</h1>
        <p className="mt-1 text-muted-foreground">
          Manage your repair services and booking requests.
        </p>
      </div>

      {/* 1 card per row on phones, 3 on bigger screens */}
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard title="Total Services" value={services.length} icon={ClipboardList} />
        <StatCard title="Approved Services" value={approvedServices} icon={BadgeCheck} />
        <StatCard title="Pending Requests" value={pendingRequests} icon={Inbox} />
      </div>

      <div className="flex flex-wrap gap-3">
        <Link href="/dashboard/technician/requests" className={buttonVariants()}>
          View Booking Requests
        </Link>
        <Link href="/dashboard/technician/add-service" className={buttonVariants({ variant: "outline" })}>
          Add a Service
        </Link>
      </div>
    </div>
  );
}
