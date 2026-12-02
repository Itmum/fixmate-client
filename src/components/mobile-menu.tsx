"use client"; // needed because we use usePathname and useSession

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, LogOut, MenuIcon, User } from "lucide-react";
import { toast } from "sonner";
import { isActiveLink, navLinks } from "@/components/nav-links";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { signOut, useSession } from "@/lib/auth-client";
import { getInitials } from "@/lib/utils";

// Hamburger menu for small screens ("md:hidden" hides it on desktop).
// The ☰ button opens a panel from the right with the links and buttons.
export function MobileMenu() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = useSession(); // current user (or null)
  const user = session?.user;

  async function handleSignOut() {
    await signOut();
    toast.success("Signed out");
    router.push("/");
  }

  return (
    <Sheet>
      {/* The ☰ button */}
      <SheetTrigger
        render={<Button variant="outline" size="icon" className="md:hidden" />}
      >
        <MenuIcon />
        <span className="sr-only">Open menu</span>
      </SheetTrigger>

      {/* The panel */}
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>

        {/* Logged in → who you are */}
        {user && (
          <div className="mx-4 flex items-center gap-3 rounded-lg bg-muted p-3">
            <Avatar className="size-10">
              <AvatarImage src={user.image ?? undefined} alt={user.name} />
              <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold">{user.name}</p>
              <Badge variant="secondary" className="capitalize">
                {user.role}
              </Badge>
            </div>
          </div>
        )}

        <nav className="flex flex-col gap-1 px-4">
          {navLinks.map((link) => (
            // SheetClose + render={<Link/>} = a link that also closes the menu
            <SheetClose
              key={link.href}
              render={<Link href={link.href} />}
              nativeButton={false} // it renders a link, not a <button>
              className={
                isActiveLink(pathname, link.href)
                  ? "rounded-lg bg-accent px-3 py-2 font-medium text-primary"
                  : "rounded-lg px-3 py-2 font-medium hover:bg-accent"
              }
            >
              {link.label}
            </SheetClose>
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-2 p-4">
          {user ? (
            // Logged in → dashboard, profile, sign out
            <>
              <SheetClose
                render={<Link href={`/dashboard/${user.role}`} />}
                nativeButton={false}
                className={buttonVariants({ size: "lg" })}
              >
                <LayoutDashboard /> Dashboard
              </SheetClose>
              <SheetClose
                render={<Link href="/dashboard/profile" />}
                nativeButton={false}
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                <User /> Update Profile
              </SheetClose>
              <SheetClose
                onClick={handleSignOut}
                className={buttonVariants({ variant: "destructive", size: "lg" })}
              >
                <LogOut /> Sign Out
              </SheetClose>
            </>
          ) : (
            // Logged out → sign in / sign up
            <>
              <SheetClose
                render={<Link href="/sign-in" />}
                nativeButton={false}
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                Sign In
              </SheetClose>
              <SheetClose
                render={<Link href="/sign-up" />}
                nativeButton={false}
                className={buttonVariants({ size: "lg" })}
              >
                Sign Up
              </SheetClose>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
