import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TrustBar } from "@/components/sections/TrustBar";
import { buildMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/seo";
import { cities } from "@/data/cities";

export const metadata: Metadata = buildMetadata({
  title: "About LAPlandscaping | Hardscape & Irrigation Contractor Mecklenburg County NC",
  description:
    "LAPlandscaping has served Mecklenburg County homeowners since 2013. Licensed, insured hardscape and irrigation contractor in Charlotte, Huntersville, Cornelius, Davidson & Matthews NC.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section className="py-16 bg-green-800 text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">
            About LAPlandscaping
          </h1>
          <p className="text-green-200 text-lg max-w-2xl mx-auto">
            Mecklenburg County&apos;s trusted hardscape and irrigation contractor since 2013.
            Locally owned, licensed, and built on a foundation of quality and honesty.
          </p>
        </div>
      </section>

      <TrustBar />

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  LAPlandscaping was founded in Charlotte, NC with a simple mission: deliver
                  exceptional hardscape and irrigation work that genuinely transforms how
                  Mecklenburg County homeowners experience their outdoor spaces.
                </p>
                <p>
                  Over more than a decade, we&apos;ve built hundreds of paver patios, retaining
                  walls, outdoor kitchens, and irrigation systems across Charlotte, Huntersville,
                  Cornelius, Davidson, and Matthews. Every project starts with a free on-site
                  consultation and ends with a customer who&apos;s proud to show off their yard.
                </p>
                <p>
                  We&apos;re a locally owned company — not a franchise, not a big-box crew. You&apos;ll
                  work with our team from the first estimate through the final walkthrough.
                </p>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Credentials</h2>
              <ul className="space-y-3">
                {[
                  "Licensed Landscape Contractor — North Carolina",
                  "General Liability Insurance — fully covered",
                  "Workers Compensation Coverage",
                  "10+ years serving Mecklenburg County",
                  "100+ five-star Google reviews",
                  "Certified in Rain Bird & Hunter irrigation systems",
                  "Familiar with HOA requirements in all 5 cities",
                  "Free estimates — always, for every project",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-gray-700">
                    <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Service areas */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Communities We Serve
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {cities.map((city) => (
              <div key={city.slug} className="bg-white rounded-lg border border-gray-200 p-4 text-center">
                <h3 className="font-bold text-gray-900 mb-2">{city.name}</h3>
                <div className="space-y-1">
                  <Link href={`/${city.hardscapeSlug}`} className="block text-xs text-green-700 hover:underline">Hardscape</Link>
                  <Link href={`/${city.irrigationSlug}`} className="block text-xs text-blue-700 hover:underline">Irrigation</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-green-800 text-white text-center">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="text-3xl font-bold mb-4">Ready to work with us?</h2>
          <p className="text-green-200 mb-8">Get a free on-site estimate for your project — no obligation, no prices until we see your property.</p>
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
