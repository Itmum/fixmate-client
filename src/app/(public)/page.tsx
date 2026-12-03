import { Suspense } from "react";
import Link from "next/link";
import { CategoriesSection } from "@/components/categories-section";
import { FeaturedServices, FeaturedServicesLoading } from "@/components/featured-services";
import { HeroSection } from "@/components/hero-section";
import { HowItWorks } from "@/components/how-it-works";
import { buttonVariants } from "@/components/ui/button";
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

      {/* Last call to action (also separates the dark section from the dark footer) */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="rounded-2xl bg-primary px-6 py-12 text-center text-primary-foreground md:px-12">
          <h2 className="text-3xl font-bold md:text-4xl">Ready to get your device fixed?</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/90">
            Find a verified technician near you and send a request in minutes.
          </p>
          <Link
            href="/services"
            className={buttonVariants({ variant: "secondary", size: "lg", className: "mt-6" })}
          >
            Browse Services
          </Link>
        </div>
      </section>
    </main>
  );
}
