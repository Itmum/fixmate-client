import Link from "next/link";
import { Logo } from "@/components/logo";
import { buttonVariants } from "@/components/ui/button";

// Links shown in the middle of the navbar
const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "How It Works" },
];

// Top navigation bar for the public pages.
// "sticky top-0" keeps it at the top of the screen while scrolling.
export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-card">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Logo />

        {/* Page links (hidden on small screens for now — mobile menu comes next) */}
        <ul className="hidden gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="font-medium hover:text-primary">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Logged-out buttons (the avatar menu comes after Better Auth) */}
        <div className="flex gap-2">
          <Link href="/sign-in" className={buttonVariants({ variant: "ghost" })}>
            Sign In
          </Link>
          <Link href="/sign-up" className={buttonVariants()}>
            Sign Up
          </Link>
        </div>
      </nav>
    </header>
  );
}
