import Link from "next/link";
import { Clock, HardHat, Users } from "lucide-react";
import { StatCard } from "@/components/stat-card";
import { buttonVariants } from "@/components/ui/button";
import { requireUser } from "@/lib/session";
import type { Service, User } from "@/lib/types";

// Checks the login on every visit (see dashboard/layout.tsx)
export const instant = false;

export const metadata = {
  title: "Admin Dashboard | FixMate",
};

// Admin overview — shown at "/dashboard/admin"
export default async function AdminDashboardPage() {
  const user = await requireUser("admin"); // only admins can see this page

  // All users and all services
  const usersRes = await fetch(`${process.env.API_URL}/api/admin/users`);
  const users: User[] = await usersRes.json();

  const servicesRes = await fetch(`${process.env.API_URL}/api/admin/services`);
  const services: Service[] = await servicesRes.json();

  // Count for each card
  const technicians = users.filter((u) => u.role === "technician").length;
  const pendingServices = services.filter((s) => s.approvalStatus === "pending").length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Welcome, {user.name}</h1>
        <p className="mt-1 text-muted-foreground">
          Check new services, users and bookings across FixMate.
        </p>
      </div>

      {/* 1 card per row on phones, 3 on bigger screens */}
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard title="Total Users" value={users.length} icon={Users} />
        <StatCard title="Total Technicians" value={technicians} icon={HardHat} />
        <StatCard title="Pending Services" value={pendingServices} icon={Clock} />
      </div>

      <div className="flex flex-wrap gap-3">
        <Link href="/dashboard/admin/services" className={buttonVariants()}>
          Manage Services
        </Link>
      </div>
    </div>
  );
}
