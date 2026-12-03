import { ServiceStatusButtons } from "@/components/service-status-buttons";
import { StatusFilter } from "@/components/status-filter";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { statusColors } from "@/lib/constants";
import { requireUser } from "@/lib/session";
import type { Service } from "@/lib/types";

// Checks the login on every visit (see dashboard/layout.tsx)
export const instant = false;

export const metadata = {
  title: "Manage Services | FixMate",
};

// Manage Services page — shown at "/dashboard/admin/services"
// With a filter: "/dashboard/admin/services?status=pending"
export default async function ManageServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  await requireUser("admin"); // only admins can see this page
  const { status } = await searchParams; // undefined when "All" is selected

  // Ask the server for the services (pending ones come first)
  let url = `${process.env.API_URL}/api/admin/services`;
  if (status) {
    url = url + `?status=${status}`;
  }
  const res = await fetch(url);
  const services: Service[] = await res.json();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Manage Services</h1>
        <p className="mt-1 text-muted-foreground">
          Approve or reject new services. Only approved services are shown to customers.
        </p>
      </div>

      <StatusFilter
        basePath="/dashboard/admin/services"
        statuses={["pending", "approved", "rejected"]}
        current={status}
      />

      {services.length === 0 ? (
        <p className="rounded-xl border bg-card p-10 text-center text-muted-foreground">
          {status ? `No ${status} services right now.` : "No services yet."}
        </p>
      ) : (
        <div className="rounded-xl border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Service</TableHead>
                <TableHead>Technician</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {services.map((service) => (
                <TableRow key={service._id}>
                  <TableCell>
                    <p className="font-medium">{service.title}</p>
                    <p className="text-xs text-muted-foreground">{service.category}</p>
                  </TableCell>
                  <TableCell>{service.technicianName}</TableCell>
                  <TableCell>${service.basePrice}</TableCell>
                  <TableCell>
                    <Badge className={`capitalize ${statusColors[service.approvalStatus]}`}>
                      {service.approvalStatus}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <ServiceStatusButtons
                      serviceId={service._id}
                      currentStatus={service.approvalStatus}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
