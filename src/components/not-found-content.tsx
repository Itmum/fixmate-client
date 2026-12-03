import Link from "next/link";
import { Wrench } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

// The 404 message + buttons. Used by both not-found.tsx files:
//   app/not-found.tsx          → wrong addresses (adds the navbar + footer itself)
//   app/(public)/not-found.tsx → notFound() inside public pages (the layout already has them)
export function NotFoundContent() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-4 py-20 text-center">
      <span className="flex size-16 items-center justify-center rounded-2xl bg-accent text-primary">
        <Wrench className="size-8" />
      </span>
      <p className="mt-6 font-heading text-7xl font-bold text-primary">404</p>
      <h1 className="mt-2 text-3xl font-bold">Page not found</h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        Looks like this page is broken beyond repair — or it never existed. Let&apos;s get you back
        on track.
      </p>

      {/* Stacked on phones, side by side from small tablets */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className={buttonVariants({ size: "lg" })}>
          Back to Home
        </Link>
        <Link href="/services" className={buttonVariants({ size: "lg", variant: "outline" })}>
          Browse Services
        </Link>
      </div>
    </main>
  );
}
