import Link from "next/link";
import { CheckCircle, Circle, CreditCard, ShieldCheck, Wrench } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

// Small trust points under the buttons
const trustPoints = ["Pay after the fix", "Admin-approved technicians", "Track every step"];

// The steps shown in the example job card (done = finished, current = happening now)
const jobSteps = [
  { label: "Requested", state: "done" },
  { label: "Accepted", state: "done" },
  { label: "In Progress", state: "current" },
  { label: "Completed", state: "next" },
];

// Big banner at the top of the Home page.
// Phones: text on top, example card below. Big screens: side by side.
export function HeroSection() {
  return (
    <section className="bg-linear-to-b from-accent to-background">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 md:py-20 lg:grid-cols-2">
        {/* Left: text + buttons */}
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-card px-3 py-1 text-sm font-medium text-primary">
            <ShieldCheck className="size-4" /> Verified repair technicians
          </p>

          <h1 className="mt-5 text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
            Broken Device? Get It Fixed by{" "}
            <span className="text-primary">Verified Technicians</span>
          </h1>

          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            Book a trusted technician for your phone, laptop, AC, fridge or TV. Follow the job
            step by step, and pay only after it&apos;s done.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/services" className={buttonVariants({ size: "lg" })}>
              Browse Services
            </Link>
            <Link href="/about" className={buttonVariants({ size: "lg", variant: "outline" })}>
              How It Works
            </Link>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {trustPoints.map((point) => (
              <li key={point} className="flex items-center gap-2">
                <CheckCircle className="size-4 text-primary" /> {point}
              </li>
            ))}
          </ul>
        </div>

        {/* Right: an example job card (the "picture" of the hero) */}
        <div className="mx-auto w-full max-w-md rounded-2xl border bg-card p-6 shadow-xl">
          <div className="flex items-center justify-between">
            <p className="font-mono text-xs text-muted-foreground">JOB #FM-1024</p>
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-700">
              In Progress
            </span>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Wrench className="size-6" />
            </span>
            <div>
              <p className="font-heading font-semibold">iPhone Screen Replacement</p>
              <p className="text-sm text-muted-foreground">Technician: Rakib Hasan</p>
            </div>
          </div>

          {/* The status steps */}
          <ul className="mt-6 space-y-3">
            {jobSteps.map((step) => (
              <li key={step.label} className="flex items-center gap-3">
                {step.state === "next" ? (
                  <Circle className="size-5 text-muted-foreground/50" />
                ) : (
                  <CheckCircle
                    className={step.state === "current" ? "size-5 text-amber-500" : "size-5 text-primary"}
                  />
                )}
                <span className={step.state === "next" ? "text-muted-foreground" : "font-medium"}>
                  {step.label}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-center justify-between rounded-xl bg-muted p-4">
            <span className="flex items-center gap-2 text-sm text-muted-foreground">
              <CreditCard className="size-4" /> Pay after completion
            </span>
            <span className="font-heading text-xl font-bold">$25</span>
          </div>
        </div>
      </div>
    </section>
  );
}
