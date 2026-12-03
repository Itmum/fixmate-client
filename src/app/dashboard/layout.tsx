import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { DashboardNav } from "@/components/dashboard-nav";
import { Logo } from "@/components/logo";

// Dashboard pages must check who is logged in (reads the login cookie) on every visit,
// so they can't open "instantly". This tells Next.js that's expected (stops the dev hint).
export const instant = false;

// Layout for every page inside /dashboard.
// Dark sidebar on the left (on top for mobile) + the page on the right.
// No navbar and footer here — those are only for the (public) pages.
//
// "children" = the page being shown (e.g. dashboard/customer/page.tsx).
// React.ReactNode just means "anything React can show".
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="flex flex-col gap-6 bg-sidebar p-4 text-sidebar-foreground md:sticky md:top-0 md:h-screen md:w-64">
        <Logo />

        {/* Suspense: DashboardNav reads the URL (same reason as in navbar.tsx) */}
        <Suspense fallback={null}>
          <DashboardNav />
        </Suspense>

        <Link
          href="/"
          className="mt-auto hidden items-center gap-2 text-sm text-white/70 hover:text-white md:flex"
        >
          <ArrowLeft className="size-4" /> Back to website
        </Link>
      </aside>

      <main className="flex-1 p-6 md:p-10">{children}</main>
    </div>
  );
}
