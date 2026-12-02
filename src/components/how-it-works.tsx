import { ClipboardList, CreditCard, Search, Wrench } from "lucide-react";

// The 4 steps of FixMate (used on the About page and later on the Home page)
const steps = [
  {
    Icon: Search,
    title: "Find a Service",
    text: "Search by device or problem and compare verified technicians, prices and areas.",
  },
  {
    Icon: ClipboardList,
    title: "Send a Request",
    text: "Describe the problem, pick a date and share your address. No payment needed.",
  },
  {
    Icon: Wrench,
    title: "Technician Fixes It",
    text: "Track the job live: Requested → Accepted → In Progress → Completed.",
  },
  {
    Icon: CreditCard,
    title: "Pay After Completion",
    text: "Pay only after the technician marks the job completed.",
  },
];

export function HowItWorks() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map(({ Icon, title, text }, index) => (
        <div key={title} className="rounded-xl border bg-card p-6">
          <div className="flex items-center justify-between">
            <span className="flex size-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Icon className="size-6" />
            </span>
            <span className="font-heading text-3xl font-bold text-muted-foreground/40">
              0{index + 1}
            </span>
          </div>
          <h3 className="mt-4 text-lg font-semibold">{title}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{text}</p>
        </div>
      ))}
    </div>
  );
}
