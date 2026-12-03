"use client"; // uses clicks, so it runs in the browser

import { useRouter } from "next/navigation";
import { Check, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

type Props = {
  serviceId: string;
  currentStatus: string;
};

// Approve / Reject buttons for one service (admin's Manage Services page)
export function ServiceStatusButtons({ serviceId, currentStatus }: Props) {
  const router = useRouter();

  // newStatus is "approved" or "rejected"
  async function changeStatus(newStatus: string) {
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/services/${serviceId}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });

    toast.success(`Service ${newStatus}`);
    router.refresh(); // reload the page data so the new status shows
  }

  return (
    <div className="flex justify-end gap-2">
      {/* Hide the button for the status it already has */}
      {currentStatus !== "approved" && (
        <Button size="sm" onClick={() => changeStatus("approved")}>
          <Check /> Approve
        </Button>
      )}
      {currentStatus !== "rejected" && (
        <Button size="sm" variant="outline" onClick={() => changeStatus("rejected")}>
          <X /> Reject
        </Button>
      )}
    </div>
  );
}
