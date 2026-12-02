"use client"; // uses useSession and clicks, so it runs in the browser

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LayoutDashboard, LogOut, User } from "lucide-react";
import { toast } from "sonner";
import { signOut, useSession } from "@/lib/auth-client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// "Nadia Ahmed" → "NA" (shown when the user has no photo)
function getInitials(name: string) {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

// Right side of the navbar:
// - logged out → Sign In / Sign Up buttons
// - logged in  → avatar that opens a menu
export function UserMenu() {
  const router = useRouter();
  const { data: session, isPending } = useSession(); // current user (or null)

  // Still checking if someone is logged in → small grey circle
  if (isPending) {
    return <div className="size-9 animate-pulse rounded-full bg-muted" />;
  }

  // Not logged in
  if (!session) {
    return (
      <div className="flex gap-2">
        <Link href="/sign-in" className={buttonVariants({ variant: "ghost" })}>
          Sign In
        </Link>
        <Link href="/sign-up" className={buttonVariants()}>
          Sign Up
        </Link>
      </div>
    );
  }

  const user = session.user;

  async function handleSignOut() {
    await signOut();
    toast.success("Signed out");
    router.push("/");
  }

  return (
    <DropdownMenu>
      {/* The avatar button */}
      <DropdownMenuTrigger className="rounded-full">
        <Avatar className="size-9">
          <AvatarImage src={user.image ?? undefined} alt={user.name} />
          <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>

      {/* The menu */}
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>
            <p className="font-semibold text-foreground">{user.name}</p>
            <Badge variant="secondary" className="mt-1 capitalize">
              {user.role}
            </Badge>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />

        {/* Each role has its own dashboard: /dashboard/customer, /technician, /admin */}
        <DropdownMenuItem render={<Link href={`/dashboard/${user.role}`} />}>
          <LayoutDashboard /> Dashboard
        </DropdownMenuItem>
        <DropdownMenuItem render={<Link href="/dashboard/profile" />}>
          <User /> Update Profile
        </DropdownMenuItem>
        <DropdownMenuSeparator />

        <DropdownMenuItem variant="destructive" onClick={handleSignOut}>
          <LogOut /> Sign Out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
