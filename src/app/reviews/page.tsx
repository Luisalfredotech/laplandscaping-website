import type { Metadata } from "next";
import Link from "next/link";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ReviewsWidget } from "@/components/sections/ReviewsWidget";
import { buildMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Reviews | 5-Star Hardscape & Irrigation Contractor | LAPlandscaping Charlotte NC",
  description:
    "Read 5-star reviews from LAPlandscaping customers across Charlotte, Huntersville, Cornelius, Davidson & Matthews NC. Mecklenburg County's top-rated hardscape and irrigation contractor.",
  path: "/reviews",
});

export default function ReviewsPage() {
  return (
    <>
      <section className="py-12 bg-green-800 text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-3">Customer Reviews</h1>
          <p className="text-green-200 text-lg max-w-xl mx-auto">
            100+ five-star reviews from homeowners across Mecklenburg County.
          </p>
        </div>
      </section>

      <ReviewsWidget
        heading="What Our Customers Are Saying"
        subheading="Real reviews from real homeowners in Charlotte, Huntersville, Cornelius, Davidson & Matthews NC"
      />

      <section className="py-16 bg-green-800 text-white text-center">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="text-3xl font-bold mb-4">Ready to be our next success story?</h2>
          <p className="text-green-200 mb-8">Get a free estimate and see why Mecklenburg County homeowners choose LAPlandscaping.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-white text-green-800 hover:bg-green-50 font-bold px-10">Get Free Quote</Button>
            </Link>
            <a href={SITE_CONFIG.phoneHref}>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-green-700 font-bold px-10">
                <Phone className="h-5 w-5 mr-2" />{SITE_CONFIG.phone}
              </Button>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
