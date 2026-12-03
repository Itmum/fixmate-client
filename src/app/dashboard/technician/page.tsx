import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { requireUser } from "@/lib/session";

// Checks the login on every visit (see dashboard/layout.tsx)
export const instant = false;

export const metadata = {
  title: "Technician Dashboard | FixMate",
};

// Technician overview — shown at "/dashboard/technician"
export default async function TechnicianDashboardPage() {
  const user = await requireUser("technician"); // only technicians can see this page

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Welcome, {user.name}</h1>
        <p className="mt-1 text-muted-foreground">
          Manage your repair services and booking requests.
        </p>
      </div>

      {/* Empty state — real services and stats come in later steps */}
      <div className="flex flex-col items-center gap-3 rounded-xl border bg-card p-10 text-center">
        <PlusCircle className="size-10 text-primary" />
        <h2 className="text-xl font-semibold">No services yet</h2>
        <p className="text-muted-foreground">
          Add your first repair service so customers can book you.
        </p>
        <Link href="/dashboard/technician/add-service" className={buttonVariants()}>
          Add a Service
        </Link>
      </div>
    </div>
  );
}
