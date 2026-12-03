import { RoleSelect } from "@/components/role-select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { requireUser } from "@/lib/session";
import type { User } from "@/lib/types";
import { getInitials } from "@/lib/utils";

// Checks the login on every visit (see dashboard/layout.tsx)
export const instant = false;

export const metadata = {
  title: "Manage Users | FixMate",
};

// Manage Users page — shown at "/dashboard/admin/users"
export default async function ManageUsersPage() {
  const admin = await requireUser("admin"); // the logged-in admin

  const res = await fetch(`${process.env.API_URL}/api/admin/users`);
  const users: User[] = await res.json();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Manage Users</h1>
        <p className="mt-1 text-muted-foreground">
          {users.length} user(s). Change a role with the dropdown.
        </p>
      </div>

      {/* PHONES AND TABLETS: one card per user (lg:hidden = hide on large screens) */}
      <div className="space-y-4 lg:hidden">
        {users.map((user) => (
          <div key={user._id} className="rounded-xl border bg-card p-4">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarImage src={user.image ?? undefined} alt={user.name} />
                <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
              </Avatar>
              {/* min-w-0 + break-all: long emails wrap instead of pushing the card wider */}
              <div className="min-w-0">
                <p className="font-medium">{user.name}</p>
                <p className="break-all text-sm text-muted-foreground">{user.email}</p>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between gap-3 border-t pt-3">
              <span className="text-sm text-muted-foreground">
                Joined {new Date(user.createdAt).toLocaleDateString("en-GB")}
              </span>
              {user.email === admin.email ? (
                <Badge variant="secondary">Admin (you)</Badge>
              ) : (
                <RoleSelect userId={user._id} userName={user.name} currentRole={user.role} />
              )}
            </div>
          </div>
        ))}
      </div>

      {/* LARGE SCREENS: the table (hidden on phones and tablets) */}
      <div className="hidden rounded-xl border bg-card lg:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Joined</TableHead>
              <TableHead>Role</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user._id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={user.image ?? undefined} alt={user.name} />
                      <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{user.name}</span>
                  </div>
                </TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>{new Date(user.createdAt).toLocaleDateString("en-GB")}</TableCell>
                <TableCell>
                  {/* The admin can't change their own role → just show it */}
                  {user.email === admin.email ? (
                    <Badge variant="secondary">Admin (you)</Badge>
                  ) : (
                    <RoleSelect userId={user._id} userName={user.name} currentRole={user.role} />
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
