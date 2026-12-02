import { Button } from "@/components/ui/button";

// Home page — shown at "/"
export default function Home() {
  return (
    <main className="p-10">
      <h1 className="text-4xl font-bold">FixMate</h1>
      <p className="mt-2 text-muted-foreground">
        Device &amp; home appliance repair, by verified technicians.
      </p>

      {/* shadcn Button: "default" is the main action, "outline" is a secondary one */}
      <div className="mt-6 flex gap-3">
        <Button size="lg">Book a repair</Button>
        <Button size="lg" variant="outline">
          Browse services
        </Button>
      </div>
    </main>
  );
}
