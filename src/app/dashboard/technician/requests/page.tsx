import { RequestActions } from "@/components/request-actions";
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
  title: "Booking Requests | FixMate",
};

// Booking Requests page — shown at "/dashboard/technician/requests"
// With a filter: "/dashboard/technician/requests?status=accepted"
export default async function BookingRequestsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const user = await requireUser("technician");
  const { status } = await searchParams; // undefined when "All" is selected

  // Ask the server for the bookings of this technician's services
  let url = `${process.env.API_URL}/api/bookings/technician?email=${encodeURIComponent(user.email)}`;
  if (status) {
    url = url + `&status=${status}`;
  }
  const res = await fetch(url);
  const bookings: Booking[] = await res.json();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Booking Requests</h1>
        <p className="mt-1 text-muted-foreground">
          Accept new requests and move each job forward step by step.
        </p>
      </div>

      <StatusFilter
        basePath="/dashboard/technician/requests"
        statuses={["requested", "accepted", "in-progress", "completed"]}
        current={status}
      />

      {bookings.length === 0 ? (
        <p className="rounded-xl border bg-card p-10 text-center text-muted-foreground">
          {status
            ? `No ${status.replace("-", " ")} requests right now.`
            : "No repair requests yet. They appear here when customers book your services."}
        </p>
      ) : (
        <div className="rounded-xl border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead>Service</TableHead>
                <TableHead>Preferred date</TableHead>
                <TableHead>Problem</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bookings.map((booking) => (
                <TableRow key={booking._id}>
                  {/* Name, phone and address together */}
                  <TableCell>
                    <p className="font-medium">{booking.customerName}</p>
                    <p className="text-xs text-muted-foreground">{booking.customerPhone}</p>
                    <p className="text-xs text-muted-foreground">{booking.address}</p>
                  </TableCell>
                  <TableCell>{booking.serviceTitle}</TableCell>
                  <TableCell>{new Date(booking.preferredDate).toLocaleDateString("en-GB")}</TableCell>
                  {/* Long text wraps instead of making the table very wide */}
                  <TableCell className="max-w-xs whitespace-normal text-sm">
                    {booking.problemDescription}
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col items-start gap-1">
                      <Badge className={`capitalize ${bookingStatusColors[booking.status]}`}>
                        {booking.status}
                      </Badge>
                      {/* Completed jobs also show if the customer has paid */}
                      {booking.status === "completed" && (
                        <Badge className={`capitalize ${paymentStatusColors[booking.paymentStatus]}`}>
                          {booking.paymentStatus} · ${booking.finalAmount}
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <RequestActions
                      bookingId={booking._id}
                      status={booking.status}
                      basePrice={booking.basePrice}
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
