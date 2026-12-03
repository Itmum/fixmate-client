"use client"; // uses clicks and popups, so it runs in the browser

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Props = {
  bookingId: string;
  status: string;
  basePrice: number;
};

// The action buttons for one booking on the technician's Booking Requests page.
// Only the next step for the current status is shown:
//   requested   → Accept / Reject
//   accepted    → Start Work
//   in-progress → Mark Completed (asks for the final amount)
//   anything else → no buttons
export function RequestActions({ bookingId, status, basePrice }: Props) {
  const router = useRouter();
  const [completeOpen, setCompleteOpen] = useState(false); // "Mark Completed" popup

  // Send the new status (and the final amount when completing) to the server
  async function updateStatus(newStatus: string, finalAmount?: number) {
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/bookings/${bookingId}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus, finalAmount }),
    });

    toast.success(`Job ${newStatus}`);
    router.refresh(); // reload the page data so the new status shows
  }

  // The "Mark Completed" form → read the amount, then save
  async function handleComplete(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const finalAmount = Number(form.get("finalAmount"));

    setCompleteOpen(false);
    await updateStatus("completed", finalAmount);
  }

  // requested → Accept / Reject
  if (status === "requested") {
    return (
      <div className="flex justify-end gap-2">
        <Button size="sm" onClick={() => updateStatus("accepted")}>
          Accept
        </Button>

        {/* Reject asks "Are you sure?" first */}
        <AlertDialog>
          <AlertDialogTrigger render={<Button size="sm" variant="outline" />}>
            Reject
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Reject this request?</AlertDialogTitle>
              <AlertDialogDescription>
                The customer will see it as rejected. This can&apos;t be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Keep it</AlertDialogCancel>
              <AlertDialogAction variant="destructive" onClick={() => updateStatus("rejected")}>
                Yes, reject
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    );
  }

  // accepted → Start Work
  if (status === "accepted") {
    return (
      <div className="flex justify-end">
        <Button size="sm" onClick={() => updateStatus("in-progress")}>
          Start Work
        </Button>
      </div>
    );
  }

  // in-progress → Mark Completed (popup asks for the final amount)
  if (status === "in-progress") {
    return (
      <div className="flex justify-end">
        <Dialog open={completeOpen} onOpenChange={setCompleteOpen}>
          <DialogTrigger render={<Button size="sm" />}>Mark Completed</DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Mark job as completed</DialogTitle>
              <DialogDescription>
                Enter the final amount the customer will pay.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleComplete} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="finalAmount">Final amount ($)</Label>
                <Input
                  id="finalAmount"
                  name="finalAmount"
                  type="number"
                  min="1"
                  defaultValue={basePrice} // starts at the base price
                  required
                />
              </div>
              <Button type="submit" className="w-full">
                Complete Job
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  // completed, rejected, cancelled → nothing to do
  return null;
}
