"use client"; // reacts to changes, so it runs in the browser

import { useRouter } from "next/navigation";
import { toast } from "sonner";

type Props = {
  userId: string;
  currentRole: string;
};

// Dropdown to change one user's role (admin's Manage Users page)
export function RoleSelect({ userId, currentRole }: Props) {
  const router = useRouter();

  // Runs when the admin picks a different role
  async function handleChange(event: React.ChangeEvent<HTMLSelectElement>) {
    const newRole = event.target.value;

    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/users/${userId}/role`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role: newRole }),
    });

    toast.success(`Role changed to ${newRole}`);
    router.refresh(); // reload the page data
  }

  return (
    <select
      defaultValue={currentRole}
      onChange={handleChange}
      className="h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm capitalize"
    >
      <option value="customer">Customer</option>
      <option value="technician">Technician</option>
      <option value="admin">Admin</option>
    </select>
  );
}
