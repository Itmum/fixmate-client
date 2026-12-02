import Link from "next/link";
import { Logo } from "@/components/logo";
import { MobileMenu } from "@/components/mobile-menu";
import { NavLinks } from "@/components/nav-links";
import { buttonVariants } from "@/components/ui/button";

// Top navigation bar for the public pages.
// "sticky top-0" keeps it at the top of the screen while scrolling.
export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-card">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Logo />

        {/* Page links — active one is highlighted (hidden on small screens for now) */}
        <NavLinks />

        {/* Logged-out buttons — desktop only (the avatar menu comes after Better Auth) */}
        <div className="hidden gap-2 md:flex">
          <Link href="/sign-in" className={buttonVariants({ variant: "ghost" })}>
            Sign In
          </Link>
          <Link href="/sign-up" className={buttonVariants()}>
            Sign Up
          </Link>
        </div>

        {/* ☰ menu — mobile only */}
        <MobileMenu />
      </nav>
    </header>
  );
}
