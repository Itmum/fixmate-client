import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { DashboardNav } from "@/components/dashboard-nav";
import { DashboardTopbar } from "@/components/dashboard-topbar";
import { Logo } from "@/components/logo";

// Dashboard pages must check who is logged in (reads the login cookie) on every visit,
// so they can't open "instantly". This tells Next.js that's expected (stops the dev hint).
export const instant = false;

// Layout for every page inside /dashboard.
// - Desktop: dark sidebar on the left + top bar + the page
// - Phones:  the sidebar is hidden; the top bar's ☰ button opens it instead
// No navbar and footer here — those are only for the (public) pages.
//
// "children" = the page being shown (e.g. dashboard/customer/page.tsx).
// React.ReactNode just means "anything React can show".
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar — desktop only ("hidden md:flex") */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col gap-6 bg-sidebar p-4 text-sidebar-foreground md:flex">
        <Logo />

        {/* Suspense: DashboardNav reads the URL (same reason as in navbar.tsx) */}
        <Suspense fallback={null}>
          <DashboardNav />
        </Suspense>

        <Link
          href="/"
          className="mt-auto flex items-center gap-2 text-sm text-white/70 hover:text-white"
        >
          <ArrowLeft className="size-4" /> Back to website
        </Link>
      </aside>

      {/* Right side: top bar + the page. min-w-0 lets wide tables scroll instead of stretching the page */}
      <div className="flex min-w-0 flex-1 flex-col">
        <Suspense fallback={<div className="h-16 border-b bg-card" />}>
          <DashboardTopbar />
        </Suspense>
        <main className="flex-1 p-4 md:p-10">{children}</main>
      </div>
    </div>
  );
}
