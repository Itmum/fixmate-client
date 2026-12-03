import Image from "next/image";
import Link from "next/link";
import { CancelBookingButton } from "@/components/cancel-booking-button";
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
import { bookingStatusColors, paymentStatusColors } from "@/lib/constants";
import { requireUser } from "@/lib/session";
import type { Booking } from "@/lib/types";

// Checks the login on every visit (see dashboard/layout.tsx)
export const instant = false;

export const metadata = {
  title: "My Bookings | FixMate",
};

// My Bookings page — shown at "/dashboard/customer/bookings"
export default async function MyBookingsPage() {
  const user = await requireUser("customer");

  // Ask the server for this customer's bookings
  const res = await fetch(
    `${process.env.API_URL}/api/bookings/my?email=${encodeURIComponent(user.email)}`
  );
  const bookings: Booking[] = await res.json();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">My Bookings</h1>
        <p className="mt-1 text-muted-foreground">Follow your repair requests step by step.</p>
      </div>

      {bookings.length === 0 ? (
        // No bookings yet
        <div className="flex flex-col items-center gap-3 rounded-xl border bg-card p-10 text-center">
          <p className="text-muted-foreground">You haven&apos;t requested any repairs yet.</p>
          <Link href="/services" className={buttonVariants()}>
            Browse Services
          </Link>
        </div>
      ) : (
        <>
          {/* PHONES AND TABLETS: one card per booking (lg:hidden = hide on large screens) */}
          <div className="space-y-4 lg:hidden">
            {bookings.map((booking) => (
              <div key={booking._id} className="rounded-xl border bg-card p-4">
                <div className="flex items-center gap-3">
                  <Image
                    src={booking.serviceImage}
                    alt={booking.serviceTitle}
                    width={48}
                    height={48}
                    className="size-12 shrink-0 rounded-lg object-cover"
                  />
                  <div className="min-w-0">
                    <p className="font-medium">{booking.serviceTitle}</p>
                    <p className="text-sm text-muted-foreground">By {booking.technicianName}</p>
                  </div>
                </div>
  
                <div className="mt-3 flex flex-wrap gap-2">
                  <Badge className={`capitalize ${bookingStatusColors[booking.status]}`}>
                    {booking.status}
                  </Badge>
                  <Badge className={`capitalize ${paymentStatusColors[booking.paymentStatus]}`}>
                    {booking.paymentStatus}
                  </Badge>
                </div>
  
                <div className="mt-3 flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    {new Date(booking.preferredDate).toLocaleDateString("en-GB")}
                  </span>
                  <span className="font-semibold">${booking.finalAmount}</span>
                </div>
  
                {booking.status === "requested" && (
                  <div className="mt-3 border-t pt-3">
                    <CancelBookingButton bookingId={booking._id} />
                  </div>
                )}
              </div>
            ))}
          </div>
  
          {/* LARGE SCREENS: the table (hidden on phones and tablets) */}
          <div className="hidden rounded-xl border bg-card lg:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service</TableHead>
                  <TableHead>Technician</TableHead>
                  <TableHead>Preferred date</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Payment</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {bookings.map((booking) => (
                  <TableRow key={booking._id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Image
                          src={booking.serviceImage}
                          alt={booking.serviceTitle}
                          width={48}
                          height={48}
                          className="size-12 rounded-lg object-cover"
                        />
                        <span className="font-medium">{booking.serviceTitle}</span>
                      </div>
                    </TableCell>
                    <TableCell>{booking.technicianName}</TableCell>
                    {/* "2026-12-10T00:00..." → "10/12/2026" */}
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
                    <TableCell className="text-right">
                      {/* You can only cancel while the technician hasn't answered yet */}
                      {booking.status === "requested" && (
                        <CancelBookingButton bookingId={booking._id} />
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </>
      )}
    </div>
  );
}
