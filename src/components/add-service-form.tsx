"use client"; // this form handles typing and clicking, so it runs in the browser

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { categories, serviceModes } from "@/lib/constants";

// Same look as the shadcn <Input>, for the two simple dropdowns
const selectClass = "h-8 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm";

type Props = {
  technicianName: string;
  technicianEmail: string;
};

// The "Add Service" form. The page gives us the logged-in technician's name and email.
export function AddServiceForm({ technicianName, technicianEmail }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false); // true while waiting for the server

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); // stop the browser from reloading the page

    // Read all inputs by their "name" → { title: "...", category: "...", ... }
    const form = new FormData(event.currentTarget);
    const service = {
      ...Object.fromEntries(form),
      technicianName,
      technicianEmail,
    };

    setLoading(true);
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/services`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(service),
    });
    setLoading(false);

    // Server said no (e.g. missing field) → red toast with its message
    if (!res.ok) {
      const data = await res.json();
      toast.error(data.message || "Could not add the service");
      return;
    }

    toast.success("Service submitted — waiting for admin approval");
    router.push("/dashboard/technician");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-xl border bg-card p-6 md:p-8">
      <div className="space-y-2">
        <Label htmlFor="title">Service title</Label>
        <Input id="title" name="title" placeholder="e.g. iPhone Screen Replacement" required />
      </div>

      {/* Two fields side by side on bigger screens */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <select id="category" name="category" className={selectClass} required>
            {categories.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="serviceMode">Service mode</Label>
          <select id="serviceMode" name="serviceMode" className={selectClass} required>
            {serviceModes.map((mode) => (
              <option key={mode}>{mode}</option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="basePrice">Base price ($)</Label>
          <Input id="basePrice" name="basePrice" type="number" min="1" required />
        </div>

        <div className="space-y-2">
          <Label htmlFor="estimatedDuration">Estimated time</Label>
          <Input id="estimatedDuration" name="estimatedDuration" placeholder="e.g. 1-2 hours" required />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="serviceArea">Service area</Label>
        <Input id="serviceArea" name="serviceArea" placeholder="e.g. Dhanmondi, Dhaka" required />
      </div>

      {/* Image link for now — uploading photos (ImgBB) comes in a later step */}
      <div className="space-y-2">
        <Label htmlFor="image">Image URL</Label>
        <Input id="image" name="image" type="url" placeholder="https://..." required />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          name="description"
          rows={4}
          placeholder="What do you fix and what is included?"
          required
        />
      </div>

      <Button type="submit" size="lg" disabled={loading}>
        {loading ? "Submitting..." : "Submit for Approval"}
      </Button>
    </form>
  );
}
