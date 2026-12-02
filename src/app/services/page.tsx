import type { Service } from "@/lib/types";

// Browse Services page — shown at "/services"
// This is a Server Component: it runs on the Next.js server and fetches from our Express API.
export default async function ServicesPage() {
  const res = await fetch(`${process.env.API_URL}/api/services`);
  const services: Service[] = await res.json();

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold">Browse Services</h1>
      <p className="mt-2 text-muted-foreground">{services.length} services found</p>

      <ul className="mt-6 space-y-2">
        {services.map((service) => (
          <li key={service._id}>
            {service.title} — {service.category} — ${service.basePrice}
          </li>
        ))}
      </ul>
    </main>
  );
}
