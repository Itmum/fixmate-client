import { AddServiceForm } from "@/components/add-service-form";
import { requireUser } from "@/lib/session";

// Checks the login on every visit (see dashboard/layout.tsx)
export const instant = false;

export const metadata = {
  title: "Add Service | FixMate",
};

// Add Service page — shown at "/dashboard/technician/add-service"
export default async function AddServicePage() {
  const user = await requireUser("technician"); // only technicians can add services

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Add a Service</h1>
        <p className="mt-1 text-muted-foreground">
          New services are checked by an admin before customers can see them.
        </p>
      </div>

      {/* The form runs in the browser; we pass it who is adding the service */}
      <AddServiceForm technicianName={user.name} technicianEmail={user.email} />
    </div>
  );
}
