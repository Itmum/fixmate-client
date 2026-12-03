import Image from "next/image";
import { notFound } from "next/navigation";
import { RequestRepairButton } from "@/components/request-repair-button";
import { Badge } from "@/components/ui/badge";
import type { Service } from "@/lib/types";

// Service Details page — shown at "/services/<id>"
export default async function ServiceDetailsPage(props: {
  params: Promise<{ id: string }>; // the URL part, e.g. { id: "665f..." }
}) {
  const { id } = await props.params; // the <id> part of the URL

  const res = await fetch(`${process.env.API_URL}/api/services/${id}`);

  // Server says 404 (wrong id, or not approved/available) → show the Not Found page
  if (!res.ok) {
    notFound();
  }
  const service: Service = await res.json();

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 md:py-12">
      {/* Large image */}
      <div className="relative aspect-2/1 overflow-hidden rounded-xl">
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(max-width: 896px) 100vw, 896px"
          className="object-cover"
          preload // main image of the page → load it first ("priority" is deprecated in Next.js 16)
        />
      </div>

      {/* Title + badges */}
      <div className="mt-6 flex gap-2">
        <Badge>{service.category}</Badge>
        <Badge variant="secondary">{service.serviceMode}</Badge>
      </div>
      <h1 className="mt-3 text-3xl font-bold md:text-4xl">{service.title}</h1>

      {/* Book this service (what it shows depends on who is logged in) */}
      <div className="mt-6">
        <RequestRepairButton service={service} />
      </div>

      {/* Key facts */}
      {/* 2 columns on phones, 4 on big screens */}
      <div className="mt-6 grid grid-cols-2 gap-4 rounded-xl border bg-card p-5 lg:grid-cols-4">
        <div>
          <p className="text-sm text-muted-foreground">Starting price</p>
          <p className="text-lg font-semibold">${service.basePrice}</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Estimated duration</p>
          <p className="text-lg font-semibold">{service.estimatedDuration}</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Service mode</p>
          <p className="text-lg font-semibold">{service.serviceMode}</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Service area</p>
          <p className="text-lg font-semibold">{service.serviceArea}</p>
        </div>
      </div>

      {/* Description */}
      <h2 className="mt-8 text-2xl font-semibold">About this service</h2>
      <p className="mt-2 text-muted-foreground">{service.description}</p>

      {/* Technician (more details like photo and bio come after Better Auth) */}
      <h2 className="mt-8 text-2xl font-semibold">Technician</h2>
      <p className="mt-2">{service.technicianName}</p>
    </main>
  );
}
