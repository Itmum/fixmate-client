import { Suspense } from "react";
import { Logo } from "@/components/logo";
import { MobileMenu } from "@/components/mobile-menu";
import { NavLinks, NavLinksFallback } from "@/components/nav-links";
import { UserMenu } from "@/components/user-menu";

// Top navigation bar for the public pages.
// "sticky top-0" keeps it at the top of the screen while scrolling.
//
// Why <Suspense>? NavLinks and MobileMenu read the current URL with usePathname().
// On pages like /services/[id] the URL is only known when someone visits, so Next.js
// needs a fallback to show while it waits (Cache Components rule in Next.js 16).
export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-card">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Logo />

        {/* Page links — active one is highlighted (desktop only) */}
        <Suspense fallback={<NavLinksFallback />}>
          <NavLinks />
        </Suspense>

        {/* Sign In / Sign Up, or the avatar menu when logged in — desktop only */}
        <div className="hidden md:block">
          <UserMenu />
        </div>

        {/* ☰ menu — mobile only (appears as soon as the URL is known) */}
        <Suspense fallback={null}>
          <MobileMenu />
        </Suspense>
      </nav>
    </header>
  );
}
