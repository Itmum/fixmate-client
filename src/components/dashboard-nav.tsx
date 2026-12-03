"use client"; // needed because we use usePathname and useSession

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "@/lib/auth-client";

// Sidebar links for each role.
// Some pages don't exist yet — we build them in the next steps.
const linksByRole = {
  customer: [
    { href: "/dashboard/customer", label: "Overview" },
    { href: "/dashboard/customer/bookings", label: "My Bookings" },
  ],
  technician: [
    { href: "/dashboard/technician", label: "Overview" },
    { href: "/dashboard/technician/services", label: "My Services" },
    { href: "/dashboard/technician/add-service", label: "Add Service" },
    { href: "/dashboard/technician/requests", label: "Booking Requests" },
  ],
  admin: [
    { href: "/dashboard/admin", label: "Overview" },
    { href: "/dashboard/admin/users", label: "Manage Users" },
    { href: "/dashboard/admin/services", label: "Manage Services" },
    { href: "/dashboard/admin/bookings", label: "All Bookings" },
  ],
};

// Every role also gets the profile page
const profileLink = { href: "/dashboard/profile", label: "Update Profile" };

// onLinkClick: optional — the mobile menu passes a function that closes it
export function DashboardNav({ onLinkClick }: { onLinkClick?: () => void }) {
  const pathname = usePathname(); // current URL, e.g. "/dashboard/customer"
  const { data: session } = useSession(); // logged-in user (or null)

  // Still loading the user → show no links yet (avoids flashing the wrong menu)
  if (!session) {
    return null;
  }

  // Pick the links for this user's role (customer if unknown)
  const role = session.user.role as keyof typeof linksByRole;
  const links = [...(linksByRole[role] ?? linksByRole.customer), profileLink];

  return (
    // Links in a column (desktop sidebar and the mobile slide-in menu)
    <nav className="flex flex-col gap-1">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          onClick={onLinkClick}
          className={
            pathname === link.href
              ? "rounded-lg bg-sidebar-accent px-3 py-2 font-medium text-primary"
              : "rounded-lg px-3 py-2 font-medium hover:bg-sidebar-accent"
          }
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
