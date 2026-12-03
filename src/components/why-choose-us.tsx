import { BadgeDollarSign, ListChecks, ShieldCheck, Wallet } from "lucide-react";

// Why customers trust FixMate (static text)
const reasons = [
  {
    Icon: ShieldCheck,
    title: "Verified technicians",
    text: "Every service is checked by our admin team before it goes live.",
  },
  {
    Icon: ListChecks,
    title: "Track every step",
    text: "See when your job is accepted, in progress and completed.",
  },
  {
    Icon: Wallet,
    title: "Pay after the service",
    text: "No advance payment. You pay only when the job is done.",
  },
  {
    Icon: BadgeDollarSign,
    title: "Clear prices",
    text: "Starting prices are shown up front, before you book.",
  },
];

// Platform numbers (static for now)
const stats = [
  { value: "500+", label: "Jobs completed" },
  { value: "50+", label: "Verified technicians" },
  { value: "4.8★", label: "Average rating" },
];

// "Why Choose Us" on the Home page.
// Phones: everything stacked. Desktop: heading + numbers left, reasons right.
export function WhyChooseUs() {
  return (
    <section className="bg-sidebar text-sidebar-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 lg:grid-cols-2">
        {/* Left: heading + numbers */}
        <div>
          <p className="text-sm font-semibold uppercase text-primary">Why choose FixMate</p>
          <h2 className="mt-2 text-3xl font-bold md:text-4xl">
            Repairs you can trust, from start to finish
          </h2>
          <p className="mt-4 text-white/70">
            No more handing over your device and hoping for the best. FixMate keeps every job
            clear and fair.
          </p>

          <div className="mt-8 grid grid-cols-3 gap-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-heading text-3xl font-bold text-primary">{stat.value}</p>
                <p className="mt-1 text-sm text-white/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: the 4 reasons (1 per row on phones, 2 per row from tablets) */}
        <div className="grid gap-4 sm:grid-cols-2">
          {reasons.map(({ Icon, title, text }) => (
            <div key={title} className="rounded-xl bg-sidebar-accent p-6">
              <Icon className="size-7 text-primary" />
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-white/70">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
