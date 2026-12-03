import Link from "next/link";
import {
  AirVent,
  Laptop,
  Refrigerator,
  Smartphone,
  Tv,
  WashingMachine,
  Zap,
} from "lucide-react";

// Each category with its icon.
// The names must match the categories saved on services (see lib/constants.ts).
const categoryCards = [
  { name: "Smartphone", Icon: Smartphone },
  { name: "Laptop & PC", Icon: Laptop },
  { name: "AC", Icon: AirVent },
  { name: "Refrigerator", Icon: Refrigerator },
  { name: "TV", Icon: Tv },
  { name: "Washing Machine", Icon: WashingMachine },
  { name: "Electrical", Icon: Zap },
];

// "Popular Categories" on the Home page.
// Each card opens the Services page already filtered, e.g. /services?category=AC
export function CategoriesSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase text-primary">Popular categories</p>
        <h2 className="mt-2 text-3xl font-bold md:text-4xl">What needs fixing?</h2>
      </div>

      {/* 2 per row on phones, 4 on tablets, all 7 in one row on desktop */}
      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
        {categoryCards.map(({ name, Icon }) => (
          <Link
            key={name}
            href={`/services?category=${encodeURIComponent(name)}`}
            className="flex flex-col items-center gap-3 rounded-xl border bg-card p-5 text-center transition hover:-translate-y-1 hover:border-primary"
          >
            <span className="flex size-12 items-center justify-center rounded-lg bg-accent text-primary">
              <Icon className="size-6" />
            </span>
            <span className="font-medium">{name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
