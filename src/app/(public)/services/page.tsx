import { ServiceCard } from "@/components/service-card";
import { ServicesFilters } from "@/components/services-filters";
import type { Service } from "@/lib/types";

// Browse Services page — shown at "/services"
// With search/filter/sort: "/services?search=screen&category=Smartphone&sort=price-asc"
// This is a Server Component: it runs on the Next.js server and fetches from our Express API.
export default async function ServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; category?: string; sort?: string }>;
}) {
  const { search, category, sort } = await searchParams;

  // Build the query for the server. URLSearchParams safely encodes things like
  // the "&" in "Laptop & PC", so it doesn't break the address.
  const params = new URLSearchParams();
  if (search) params.set("search", search);
  if (category) params.set("category", category);
  if (sort) params.set("sort", sort);

  const res = await fetch(`${process.env.API_URL}/api/services?${params.toString()}`);
  const services: Service[] = await res.json();

  return (
    // max-w-7xl + px-4 = same width and side spacing as the navbar
    <main className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-3xl font-bold">Browse Services</h1>
      <p className="mt-2 text-muted-foreground">
        {services.length} services found{category ? ` in ${category}` : ""}
      </p>

      {/* key: when the address changes (e.g. "Clear"), the form starts fresh with the new values */}
      <div className="mt-6">
        <ServicesFilters
          key={params.toString()}
          search={search}
          category={category}
          sort={sort}
        />
      </div>

      {services.length === 0 ? (
        <p className="mt-6 rounded-xl border bg-card p-10 text-center text-muted-foreground">
          No services match your search. Try another word or category.
        </p>
      ) : (
        // Grid: 1 card per row on mobile, 2 on tablet, 3 on desktop
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            // the first 3 cards are visible straight away, so load their images eagerly
            <ServiceCard key={service._id} service={service} eager={index < 3} />
          ))}
        </div>
      )}
    </main>
  );
}
