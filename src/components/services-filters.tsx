import Form from "next/form";
import Link from "next/link";
import { Search } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { categories } from "@/lib/constants";

const selectClass = "h-10 w-full rounded-lg border border-input bg-card px-2.5 text-sm md:w-48";

type ServicesFiltersProps = {
  search?: string;
  category?: string;
  sort?: string;
};

// Search box + category + sort on the Services page.
// <Form action="/services"> puts the fields in the address when you press Search:
//   /services?search=screen&category=Smartphone&sort=price-asc
// The page then reads them and asks the server. No useState needed!
export function ServicesFilters({ search, category, sort }: ServicesFiltersProps) {
  return (
    // Phones: one field per row. Desktop (md): all in one row.
    <Form action="/services" className="flex flex-col gap-3 md:flex-row">
      {/* the "name" becomes the key in the address: ?search=... */}
      <Input
        name="search"
        defaultValue={search}
        placeholder="Search services, e.g. screen"
        className="h-10 bg-card md:flex-1"
      />

      <select name="category" defaultValue={category ?? ""} className={selectClass}>
        <option value="">All categories</option>
        {categories.map((item) => (
          <option key={item}>{item}</option>
        ))}
      </select>

      <select name="sort" defaultValue={sort ?? ""} className={selectClass}>
        <option value="">Newest first</option>
        <option value="price-asc">Price: low to high</option>
        <option value="price-desc">Price: high to low</option>
      </select>

      <Button type="submit" size="lg" className="h-10">
        <Search /> Search
      </Button>

      {/* Clear = go back to /services with nothing in the address */}
      <Link href="/services" className={buttonVariants({ variant: "outline", size: "lg", className: "h-10" })}>
        Clear
      </Link>
    </Form>
  );
}
