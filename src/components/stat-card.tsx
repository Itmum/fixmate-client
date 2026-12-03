import type { LucideIcon } from "lucide-react";

type Props = {
  title: string; // e.g. "Total Requests"
  value: number; // e.g. 12
  icon: LucideIcon; // any icon from lucide-react, e.g. CalendarCheck
};

// One small box with a number, used on every dashboard overview page
export function StatCard({ title, value, icon: Icon }: Props) {
  return (
    <div className="flex items-center gap-4 rounded-xl border bg-card p-5">
      <span className="flex size-12 items-center justify-center rounded-lg bg-accent text-primary">
        <Icon className="size-6" />
      </span>
      <div>
        <p className="text-sm text-muted-foreground">{title}</p>
        <p className="font-heading text-3xl font-bold">{value}</p>
      </div>
    </div>
  );
}
