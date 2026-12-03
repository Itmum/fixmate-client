import { ServiceForm } from "@/components/service-form";
import { requireUser } from "@/lib/session";
import type { Service } from "@/lib/types";

// Checks the login on every visit (see dashboard/layout.tsx)
export const instant = false;

export const metadata = {
  title: "Edit Service | FixMate",
};

// Edit Service page — shown at "/dashboard/technician/edit-service/<id>"
export default async function EditServicePage(props: {
  params: Promise<{ id: string }>; // the URL part, e.g. { id: "665f..." }
}) {
  const user = await requireUser("technician");
  const { id } = await props.params;

  // Load the service so the form can show its current values
  const res = await fetch(`${process.env.API_URL}/api/my-services/${id}`);
  const service: Service = await res.json();

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Edit Service</h1>
        <p className="mt-1 text-muted-foreground">
          After saving, an admin checks your changes again before customers see them.
        </p>
      </div>

      {/* Same form as Add Service, but filled in (service={service}) */}
      <ServiceForm
        technicianName={user.name}
        technicianEmail={user.email}
        service={service}
      />
    </div>
  );
}
