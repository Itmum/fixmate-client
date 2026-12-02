import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { HowItWorks } from "@/components/how-it-works";
import { buttonVariants } from "@/components/ui/button";

// Browser tab title for this page
export const metadata: Metadata = {
  title: "How It Works | FixMate",
};

// What each type of user can do
const roles = [
  {
    title: "For Customers",
    points: [
      "Browse admin-approved repair services",
      "Send a repair request with your problem and address",
      "Track every step of the job",
      "Pay securely only after the job is completed",
    ],
  },
  {
    title: "For Technicians",
    points: [
      "List the repair services you offer",
      "Accept or reject incoming requests",
      "Update the job status as you work",
      "Set the final amount when the job is done",
    ],
  },
];

// About / How It Works page — shown at "/about"
export default function AboutPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-14">
      {/* Intro */}
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase text-primary">How FixMate works</p>
        <h1 className="mt-2 text-4xl font-bold">From broken to fixed in four steps</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Finding a trustworthy repair technician is hard, and you often pay before any work is
          done. On FixMate every job has a clear status, and you pay only after it is fixed.
        </p>
      </div>

      {/* The 4 steps */}
      <div className="mt-10">
        <HowItWorks />
      </div>

      {/* Customers + technicians */}
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {roles.map((role) => (
          <div key={role.title} className="rounded-xl border bg-card p-8">
            <h2 className="text-2xl font-semibold">{role.title}</h2>
            <ul className="mt-4 space-y-3">
              {role.points.map((point) => (
                <li key={point} className="flex gap-2">
                  <CheckCircle className="mt-0.5 size-5 shrink-0 text-primary" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Call to action */}
      <div className="mt-14 rounded-xl bg-primary p-10 text-center text-primary-foreground">
        <h2 className="text-3xl font-bold">Ready to get your device fixed?</h2>
        <Link
          href="/services"
          className={buttonVariants({ variant: "secondary", size: "lg", className: "mt-6" })}
        >
          Browse Services
        </Link>
      </div>
    </main>
  );
}
