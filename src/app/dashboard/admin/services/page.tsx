import { ServiceStatusButtons } from "@/components/service-status-buttons";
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
export default async function ManageServicesPage() {
  await requireUser("admin"); // only admins can see this page

  // Ask the server for every service (all technicians, all statuses)
  const res = await fetch(`${process.env.API_URL}/api/admin/services`);
  const services: Service[] = await res.json();

  // How many are waiting for a decision?
  const pendingCount = services.filter((service) => service.approvalStatus === "pending").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Manage Services</h1>
        <p className="mt-1 text-muted-foreground">
          {pendingCount} service(s) waiting for approval. Only approved services are shown to customers.
        </p>
      </div>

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
    </div>
  );
}
