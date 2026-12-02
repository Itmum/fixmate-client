"use client"; // needed because we use usePathname

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuIcon } from "lucide-react";
import { isActiveLink, navLinks } from "@/components/nav-links";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

// Hamburger menu for small screens ("md:hidden" hides it on desktop).
// The ☰ button opens a panel from the right with the links and buttons.
export function MobileMenu() {
  const pathname = usePathname();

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
        </div>
      </SheetContent>
    </Sheet>
  );
}
