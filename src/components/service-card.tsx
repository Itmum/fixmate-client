import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import type { Service } from "@/lib/types";

// One service shown as a card (used on the Home and Browse Services pages).
// "h-full" + "mt-auto" on the footer keep every card in a row the same height.
// eager = true → load the image right away (use it for the first row, which is visible immediately)
export function ServiceCard({ service, eager = false }: { service: Service; eager?: boolean }) {
  return (
    <Card className="h-full pt-0">
      {/* Image */}
      <div className="relative aspect-3/2">
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
          loading={eager ? "eager" : "lazy"}
        />
      </div>

      <CardContent className="space-y-3">
        {/* Category + service mode */}
        <div className="flex gap-2">
          <Badge>{service.category}</Badge>
          <Badge variant="secondary">{service.serviceMode}</Badge>
        </div>

        {/* Title (one line only, so all cards stay equal) */}
        <h3 className="line-clamp-1 text-lg font-semibold">{service.title}</h3>

        <p className="text-sm text-muted-foreground">📍 {service.serviceArea}</p>
        <p className="text-sm">
          By <span className="font-medium">{service.technicianName}</span>
        </p>
      </CardContent>

      <CardFooter className="mt-auto flex items-center justify-between border-t pt-4">
        <div>
          <p className="text-xs uppercase text-muted-foreground">Starting at</p>
          <p className="text-xl font-bold">${service.basePrice}</p>
        </div>
        <Link
          href={`/services/${service._id}`}
          className={buttonVariants({ variant: "outline" })}
        >
          View Details
        </Link>
      </CardFooter>
    </Card>
  );
}
