import Link from "next/link";
import { Wrench } from "lucide-react";

// FixMate logo: orange tile with a wrench + "FixMate" text.
// Used in the navbar, footer and dashboard sidebar (same size everywhere).
export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <Wrench className="size-5" />
      </span>
      <span className="font-heading text-xl font-bold">
        Fix<span className="text-primary">Mate</span>
      </span>
    </Link>
  );
}
