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
import { bookingStatusColors, paymentStatusColors } from "@/lib/constants";
import { requireUser } from "@/lib/session";
import type { Booking } from "@/lib/types";

// Checks the login on every visit (see dashboard/layout.tsx)
export const instant = false;

export const metadata = {
  title: "All Bookings | FixMate",
};

// All Bookings page — shown at "/dashboard/admin/bookings"
// Read-only: the admin only watches, technicians and customers change bookings.
// With a filter: "/dashboard/admin/bookings?status=completed"
export default async function AllBookingsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  await requireUser("admin"); // only admins can see this page
  const { status } = await searchParams; // undefined when "All" is selected

  let url = `${process.env.API_URL}/api/admin/bookings`;
  if (status) {
    url = url + `?status=${status}`;
  }
  const res = await fetch(url);
  const bookings: Booking[] = await res.json();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">All Bookings</h1>
        <p className="mt-1 text-muted-foreground">
          {bookings.length} booking(s) shown.
        </p>
      </div>

      <StatusFilter
        basePath="/dashboard/admin/bookings"
        statuses={["requested", "accepted", "in-progress", "completed", "rejected", "cancelled"]}
        current={status}
      />

      {bookings.length === 0 ? (
        <p className="rounded-xl border bg-card p-10 text-center text-muted-foreground">
          {status ? `No ${status.replace("-", " ")} bookings right now.` : "No bookings yet."}
        </p>
      ) : (
        <div className="rounded-xl border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Service</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Technician</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Payment</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bookings.map((booking) => (
                <TableRow key={booking._id}>
                  <TableCell className="font-medium">{booking.serviceTitle}</TableCell>
                  <TableCell>{booking.customerName}</TableCell>
                  <TableCell>{booking.technicianName}</TableCell>
                  <TableCell>{new Date(booking.preferredDate).toLocaleDateString("en-GB")}</TableCell>
                  <TableCell>${booking.finalAmount}</TableCell>
                  <TableCell>
                    <Badge className={`capitalize ${bookingStatusColors[booking.status]}`}>
                      {booking.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={`capitalize ${paymentStatusColors[booking.paymentStatus]}`}>
                      {booking.paymentStatus}
                    </Badge>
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
