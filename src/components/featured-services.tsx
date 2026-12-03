import Link from "next/link";
import { ServiceCard } from "@/components/service-card";
import { buttonVariants } from "@/components/ui/button";
import type { Service } from "@/lib/types";

// "Featured Services" on the Home page: the 6 newest approved services.
// This is an async Server Component — it fetches from our Express API.
export async function FeaturedServices() {
  const res = await fetch(`${process.env.API_URL}/api/featured-services`);
  const services: Service[] = await res.json();

  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <SectionHeading />

      {/* 1 card per row on phones, 2 on tablets, 3 on desktop */}
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <ServiceCard key={service._id} service={service} />
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link href="/services" className={buttonVariants({ size: "lg", variant: "outline" })}>
          View All Services
        </Link>
      </div>
    </section>
  );
}

// Grey boxes shown while the services are loading (see <Suspense> in page.tsx)
export function FeaturedServicesLoading() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <SectionHeading />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((number) => (
          <div key={number} className="h-96 animate-pulse rounded-xl bg-muted" />
        ))}
      </div>
    </section>
  );
}

// The title part (used by both components above)
function SectionHeading() {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-semibold uppercase text-primary">Featured services</p>
      <h2 className="mt-2 text-3xl font-bold md:text-4xl">Newest repairs on FixMate</h2>
      <p className="mt-3 text-muted-foreground">
        Fresh services from verified technicians, checked by our admin team.
      </p>
    </div>
  );
}
