import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

type StatusFilterProps = {
  basePath: string; // the page address, e.g. "/dashboard/technician/requests"
  statuses: string[]; // the statuses to show as buttons, e.g. ["requested", "accepted"]
  current?: string; // the status in the address right now (empty = "All")
};

// A row of filter buttons. Each button is just a link:
//   "All"       → /dashboard/technician/requests
//   "requested" → /dashboard/technician/requests?status=requested
// The page reads ?status= and asks the server for only those items.
export function StatusFilter({ basePath, statuses, current }: StatusFilterProps) {
  return (
    // flex-wrap: on phones the buttons go onto a second line instead of overflowing
    <div className="flex flex-wrap gap-2">
      <Link
        href={basePath}
        className={buttonVariants({ size: "sm", variant: current ? "outline" : "default" })}
      >
        All
      </Link>

      {statuses.map((status) => (
        <Link
          key={status}
          href={`${basePath}?status=${status}`}
          className={buttonVariants({
            size: "sm",
            variant: current === status ? "default" : "outline",
            className: "capitalize",
          })}
        >
          {status.replace("-", " ")}
        </Link>
      ))}
    </div>
  );
}
