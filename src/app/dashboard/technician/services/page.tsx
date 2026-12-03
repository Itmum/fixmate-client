import Link from "next/link";
import { Pencil } from "lucide-react";
import { DeleteServiceButton } from "@/components/delete-service-button";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { requireUser } from "@/lib/session";
import type { Service } from "@/lib/types";

// Checks the login on every visit (see dashboard/layout.tsx)
export const instant = false;

export const metadata = {
  title: "My Services | FixMate",
};

// Badge colors for each approval status
const statusColors: Record<string, string> = {
  pending: "bg-amber-100 text-amber-700",
  approved: "bg-emerald-100 text-emerald-700",
  rejected: "bg-red-100 text-red-600",
};

// My Services page — shown at "/dashboard/technician/services"
export default async function MyServicesPage() {
  const user = await requireUser("technician");

  // Ask the server for this technician's services
  const res = await fetch(
    `${process.env.API_URL}/api/my-services?email=${encodeURIComponent(user.email)}`
  );
  const services: Service[] = await res.json();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">My Services</h1>
          <p className="mt-1 text-muted-foreground">
            You have {services.length} service(s). Pending ones wait for admin approval.
          </p>
        </div>
        <Link href="/dashboard/technician/add-service" className={buttonVariants()}>
          Add Service
        </Link>
      </div>

      {services.length === 0 ? (
        // No services yet
        <p className="rounded-xl border bg-card p-10 text-center text-muted-foreground">
          You haven&apos;t added any services yet.
        </p>
      ) : (
        // One row per service
        <div className="rounded-xl border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Service</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Available</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {services.map((service) => (
                <TableRow key={service._id}>
                  <TableCell className="font-medium">{service.title}</TableCell>
                  <TableCell>{service.category}</TableCell>
                  <TableCell>${service.basePrice}</TableCell>
                  <TableCell>
                    <Badge className={`capitalize ${statusColors[service.approvalStatus]}`}>
                      {service.approvalStatus}
                    </Badge>
                  </TableCell>
                  <TableCell>{service.isAvailable ? "Yes" : "No"}</TableCell>
                  <TableCell className="space-x-2 text-right">
                    <Link
                      href={`/dashboard/technician/edit-service/${service._id}`}
                      className={buttonVariants({ variant: "outline", size: "sm" })}
                    >
                      <Pencil /> Edit
                    </Link>
                    <DeleteServiceButton
                      serviceId={service._id}
                      serviceTitle={service.title}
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
