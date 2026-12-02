"use client"; // needed because we use usePathname (a React hook that runs in the browser)

import Link from "next/link";
import { usePathname } from "next/navigation";

// Links shown in the middle of the navbar
const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "How It Works" },
];

// The navbar links. The link for the current page is orange and underlined.
export function NavLinks() {
  const pathname = usePathname(); // current URL path, e.g. "/services/123"

  return (
    <ul className="hidden gap-8 md:flex">
      {navLinks.map((link) => {
        // "/" is active only on the home page.
        // Other links are also active on their sub-pages (/services/123 → Services).
        const isActive =
          link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);

        return (
          <li key={link.href}>
            <Link
              href={link.href}
              className={
                isActive
                  ? "border-b-2 border-primary pb-1 font-medium text-primary"
                  : "font-medium hover:text-primary"
              }
            >
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
