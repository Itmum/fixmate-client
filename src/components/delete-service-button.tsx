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
};

// Delete button + "Are you sure?" popup, shown in each row of My Services
export function DeleteServiceButton({ serviceId, serviceTitle }: Props) {
  const router = useRouter();
  const [open, setOpen] = useState(false); // is the popup open?

  async function handleDelete() {
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/services/${serviceId}`, {
      method: "DELETE",
    });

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
          <AlertDialogAction variant="destructive" onClick={handleDelete}>
            Yes, delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
