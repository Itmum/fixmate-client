"use client"; // needed because we use usePathname (a React hook that runs in the browser)

import Link from "next/link";
import { usePathname } from "next/navigation";

// Links shown in the navbar (also used by the mobile menu)
export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "How It Works" },
];

// Is this link the current page?
// "/" is active only on the home page.
// Other links are also active on their sub-pages (/services/123 → Services).
export function isActiveLink(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

// Same links without the active highlight.
// Shown by <Suspense> for a moment while usePathname() is not ready yet (see navbar.tsx).
export function NavLinksFallback() {
  return (
    <ul className="hidden gap-8 md:flex">
      {navLinks.map((link) => (
        <li key={link.href}>
          <Link href={link.href} className="font-medium hover:text-primary">
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

// Desktop navbar links. The link for the current page is orange and underlined.
export function NavLinks() {
  const pathname = usePathname(); // current URL path, e.g. "/services/123"

  return (
    <ul className="hidden gap-8 md:flex">
      {navLinks.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className={
              isActiveLink(pathname, link.href)
                ? "border-b-2 border-primary pb-1 font-medium text-primary"
                : "font-medium hover:text-primary"
            }
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
