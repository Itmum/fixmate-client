"use client"; // reacts to changes, so it runs in the browser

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
} from "@/components/ui/alert-dialog";

type Props = {
  userId: string;
  userName: string;
  currentRole: string;
};

// Dropdown to change one user's role (admin's Manage Users page).
// Picking a role only opens an "Are you sure?" popup — nothing is saved until
// the admin confirms, so an accidental click does no harm.
export function RoleSelect({ userId, userName, currentRole }: Props) {
  const router = useRouter();
  // The role the admin picked and still has to confirm (null = popup closed)
  const [newRole, setNewRole] = useState<string | null>(null);

  // Confirmed → save the new role
  async function handleConfirm() {
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/users/${userId}/role`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role: newRole }),
    });

    toast.success(`${userName} is now a ${newRole}`);
    setNewRole(null); // close the popup
    router.refresh(); // reload the page data
  }

  return (
    <>
      {/* value={currentRole} → the box keeps showing the saved role until it really changes */}
      <select
        value={currentRole}
        onChange={(event) => setNewRole(event.target.value)}
        className="h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm"
      >
        <option value="customer">Customer</option>
        <option value="technician">Technician</option>
        <option value="admin">Admin</option>
      </select>

      {/* The popup is open while newRole has a value */}
      <AlertDialog
        open={newRole !== null}
        onOpenChange={(open) => {
          if (!open) setNewRole(null); // Cancel / click outside → forget the choice
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Change this user&apos;s role?</AlertDialogTitle>
            <AlertDialogDescription>
              {userName} will change from <b>{currentRole}</b> to <b>{newRole}</b>. Their
              dashboard and what they can do will change right away.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirm}>Yes, change</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
