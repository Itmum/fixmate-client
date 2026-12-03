import { Suspense } from "react";
import { FeaturedServices, FeaturedServicesLoading } from "@/components/featured-services";
import { HeroSection } from "@/components/hero-section";

// Home page — shown at "/"
// Each section is its own component, so this file stays short and easy to read.
export default function Home() {
  return (
    <main>
      <HeroSection />

      {/* Shows grey boxes while the services load from the server */}
      <Suspense fallback={<FeaturedServicesLoading />}>
        <FeaturedServices />
      </Suspense>
    </main>
  );
}
