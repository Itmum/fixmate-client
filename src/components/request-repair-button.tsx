"use client"; // uses the session, clicks and a popup, so it runs in the browser

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Wrench } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useSession } from "@/lib/auth-client";
import type { Service } from "@/lib/types";

// "Request Repair" button on the Service Details page.
// - logged out            → go to Sign In
// - technician or admin   → button disabled (only customers can book)
// - customer              → opens the request form in a popup
export function RequestRepairButton({ service }: { service: Service }) {
  const router = useRouter();
  const { data: session, isPending } = useSession(); // logged-in user (or null)
  const [open, setOpen] = useState(false); // is the popup open?
  const [loading, setLoading] = useState(false); // true while sending

  const user = session?.user;

  // Today as "2026-12-03" → the date box can't pick a day before this
  const today = new Date().toISOString().split("T")[0];

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!user) return;

    const form = new FormData(event.currentTarget);

    // The booking = copied service info + customer info + the form
    // (copied, so the booking still shows correctly if the service changes later)
    const booking = {
      serviceId: service._id,
      serviceTitle: service.title,
      serviceImage: service.image,
      category: service.category,
      basePrice: service.basePrice,
      technicianName: service.technicianName,
      technicianEmail: service.technicianEmail,
      customerName: user.name,
      customerEmail: user.email,
      customerPhone: form.get("customerPhone"),
      address: form.get("address"),
      preferredDate: form.get("preferredDate"),
      problemDescription: form.get("problemDescription"),
    };

    setLoading(true);
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/bookings`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(booking),
    });
    setLoading(false);

    // e.g. "You already have an active request for this service"
    if (!res.ok) {
      const data = await res.json();
      toast.error(data.message || "Could not send the request");
      return;
    }

    setOpen(false); // close the popup
    toast.success("Repair request sent!", {
      action: {
        label: "My Bookings",
        onClick: () => router.push("/dashboard/customer/bookings"),
      },
    });
  }

  // Still checking who is logged in
  if (isPending) {
    return (
      <Button size="lg" disabled>
        Loading...
      </Button>
    );
  }

  // Logged out → Sign In first
  if (!user) {
    return (
      <Button size="lg" onClick={() => router.push("/sign-in")}>
        <Wrench /> Request Repair
      </Button>
    );
  }

  // Technician or admin → can't book
  if (user.role !== "customer") {
    return (
      <div className="space-y-2">
        <Button size="lg" disabled>
          <Wrench /> Request Repair
        </Button>
        <p className="text-sm text-muted-foreground">Only customers can request a repair.</p>
      </div>
    );
  }

  // Customer → button that opens the form
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button size="lg" />}>
        <Wrench /> Request Repair
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Request a repair</DialogTitle>
          <DialogDescription>{service.title}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name + email come from the login, so they can't be changed */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" value={user.name} readOnly className="bg-muted" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" value={user.email} readOnly className="bg-muted" />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="customerPhone">Phone</Label>
              <Input id="customerPhone" name="customerPhone" type="tel" placeholder="01XXXXXXXXX" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="preferredDate">Preferred date</Label>
              <Input id="preferredDate" name="preferredDate" type="date" min={today} required />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">Address</Label>
            <Input id="address" name="address" placeholder="House, road, area" required />
          </div>

          <div className="space-y-2">
            <Label htmlFor="problemDescription">Problem description</Label>
            <Textarea
              id="problemDescription"
              name="problemDescription"
              rows={4}
              minLength={20} // the browser blocks shorter text
              placeholder="What is wrong with the device? (at least 20 characters)"
              required
            />
          </div>

          <Button type="submit" size="lg" className="w-full" disabled={loading}>
            {loading ? "Sending..." : "Send Request"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
