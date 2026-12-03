"use client"; // uses clicks and state, so it runs in the browser

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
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

type Props = {
  serviceId: string;
  serviceTitle: string;
  technicianEmail: string;
};

// Delete button + "Are you sure?" popup, shown in each row of My Services
export function DeleteServiceButton({ serviceId, serviceTitle, technicianEmail }: Props) {
  const router = useRouter();
  const [open, setOpen] = useState(false); // is the popup open?
  const [loading, setLoading] = useState(false); // true while deleting

  async function handleDelete() {
    setLoading(true);
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/services/${serviceId}?email=${encodeURIComponent(technicianEmail)}`,
      { method: "DELETE" }
    );
    setLoading(false);

    if (!res.ok) {
      toast.error("Could not delete the service");
      return;
    }

    toast.success("Service deleted");
    setOpen(false); // close the popup
    router.refresh(); // reload the page data so the row disappears
  }

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      {/* The red button in the table row */}
      <AlertDialogTrigger render={<Button variant="destructive" size="sm" />}>
        <Trash2 /> Delete
      </AlertDialogTrigger>

      {/* The popup */}
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this service?</AlertDialogTitle>
          <AlertDialogDescription>
            &quot;{serviceTitle}&quot; will be removed for good. This can&apos;t be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={handleDelete} disabled={loading}>
            {loading ? "Deleting..." : "Yes, delete"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
