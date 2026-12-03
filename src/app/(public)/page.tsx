import { Suspense } from "react";
import { CategoriesSection } from "@/components/categories-section";
import { FeaturedServices, FeaturedServicesLoading } from "@/components/featured-services";
import { HeroSection } from "@/components/hero-section";
import { HowItWorks } from "@/components/how-it-works";
import { WhyChooseUs } from "@/components/why-choose-us";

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

      {/* How it works — white band so it stands apart from the sections around it */}
      <section className="border-y bg-card">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase text-primary">How FixMate works</p>
            <h2 className="mt-2 text-3xl font-bold md:text-4xl">From broken to fixed in four steps</h2>
          </div>
          <div className="mt-10">
            <HowItWorks />
          </div>
        </div>
      </section>

      <CategoriesSection />

      <WhyChooseUs />
    </main>
  );
}
