"use client"; // uses the session and opens/closes a menu, so it runs in the browser

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, MenuIcon } from "lucide-react";
import { DashboardNav } from "@/components/dashboard-nav";
import { Logo } from "@/components/logo";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useSession } from "@/lib/auth-client";
import { getInitials } from "@/lib/utils";

// Bar at the top of every dashboard page.
// - Phones: ☰ button that slides in the sidebar menu from the left
// - All screens: the logged-in user's avatar, name and role on the right
export function DashboardTopbar() {
  const { data: session } = useSession(); // logged-in user (or null)
  const [open, setOpen] = useState(false); // is the mobile menu open?
  const user = session?.user;

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b bg-card px-4 md:px-10">
      {/* ☰ menu — phones and tablets only ("md:hidden") */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger render={<Button variant="outline" size="icon" className="md:hidden" />}>
          <MenuIcon />
          <span className="sr-only">Open menu</span>
        </SheetTrigger>

        {/* Same dark look as the desktop sidebar */}
        <SheetContent side="left" className="w-72 gap-6 bg-sidebar p-4 text-sidebar-foreground">
          <SheetTitle className="sr-only">Dashboard menu</SheetTitle>
          <Logo />
          {/* Clicking a link closes the menu */}
          <DashboardNav onLinkClick={() => setOpen(false)} />
          <Link
            href="/"
            className="mt-auto flex items-center gap-2 text-sm text-white/70 hover:text-white"
          >
            <ArrowLeft className="size-4" /> Back to website
          </Link>
        </SheetContent>
      </Sheet>

      {/* Desktop: a small title on the left (the logo is already in the sidebar) */}
      <p className="hidden font-heading text-lg font-semibold md:block">Dashboard</p>

      {/* Who is logged in */}
      {user && (
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-semibold">{user.name}</p>
            <Badge variant="secondary" className="capitalize">
              {user.role}
            </Badge>
          </div>
          <Avatar className="size-9">
            <AvatarImage src={user.image ?? undefined} alt={user.name} />
            <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
          </Avatar>
        </div>
      )}
    </header>
  );
}
