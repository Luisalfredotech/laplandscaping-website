import Link from "next/link";
import { MapPin, CheckCircle2, Phone } from "lucide-react";
import { serviceIconMap } from "@/lib/icons";
import { Button } from "@/components/ui/button";
import { Hero } from "@/components/sections/Hero";
import { LeadForm } from "@/components/sections/LeadForm";
import { TrustBar } from "@/components/sections/TrustBar";
import { ReviewsWidget } from "@/components/sections/ReviewsWidget";
import { FAQSection } from "@/components/sections/FAQSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { serviceSchema, breadcrumbSchema } from "@/lib/schema";
import { SITE_CONFIG } from "@/lib/seo";
import type { City } from "@/data/cities";
import type { Service } from "@/data/services";

interface CityPageTemplateProps {
  city: City;
  serviceType: "hardscape" | "irrigation";
  services: Service[];
  faqs: { question: string; answer: string }[];
  heroImage?: string;
}

const hardscapeKeywords = [
  "Paver Patios",
  "Retaining Walls",
  "Outdoor Kitchens",
  "Paver Driveways",
  "Fire Pits & Fireplaces",
  "Outdoor Living Spaces",
];

const irrigationKeywords = [
  "Sprinkler System Installation",
  "Irrigation System Design",
  "Irrigation Repair",
  "Sprinkler Winterization",
  "Zone Expansion",
  "Smart Controller Upgrades",
];

export function CityPageTemplate({
  city,
  serviceType,
  services,
  faqs,
  heroImage = "/images/hero-bg.jpg",
}: CityPageTemplateProps) {
  const isHardscape = serviceType === "hardscape";
  const pageTitle = isHardscape
    ? `Hardscape Contractor in ${city.name}, NC`
    : `Irrigation Contractor in ${city.name}, NC`;
  const serviceList = isHardscape ? hardscapeKeywords : irrigationKeywords;
  const slug = isHardscape ? city.hardscapeSlug : city.irrigationSlug;
  const pageUrl = `${SITE_CONFIG.url}/${slug}`;

  const schemaData = [
    serviceSchema(
      isHardscape ? `Hardscape Contractor ${city.name} NC` : `Irrigation Contractor ${city.name} NC`,
      isHardscape
        ? `Professional hardscape contractor serving ${city.name}, NC. Paver patios, retaining walls, outdoor kitchens, and more.`
        : `Professional irrigation installation and repair in ${city.name}, NC. Sprinkler systems, winterization, and more.`,
      pageUrl
    ),
    breadcrumbSchema([
      { name: "Home", url: SITE_CONFIG.url },
      { name: `${city.name} ${isHardscape ? "Hardscape" : "Irrigation"}`, url: pageUrl },
    ]),
  ];

  return (
    <>
      <JsonLd data={schemaData} />

      <Hero
        heading={pageTitle}
        subheading={`LAPlandscaping is ${city.name}'s trusted ${isHardscape ? "hardscape" : "irrigation"} contractor. Locally owned, licensed & insured. Free estimates for all ${city.county} County homeowners.`}
        badge={`Serving ${city.name}, NC`}
        backgroundImage={heroImage}
      />

      <TrustBar />

      {/* Intro + Form */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <span className="text-green-700 font-semibold text-sm uppercase tracking-wide">
                {city.name}, {city.stateAbbr}
              </span>
              <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-4">
                {isHardscape ? "Hardscape" : "Irrigation"} Services in{" "}
                {city.name}, NC
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">{city.description}</p>
              <p className="text-gray-600 leading-relaxed mb-6">
                {isHardscape
                  ? `LAPlandscaping serves homeowners throughout ${city.name} with expert hardscape design and installation. Whether you're looking to add a paver patio, fix a drainage problem with a retaining wall, or create a complete outdoor living space, our team handles every project with precision and care.`
                  : `LAPlandscaping provides complete irrigation services in ${city.name} — from designing and installing brand-new sprinkler systems to repairing and winterizing existing ones. Our technicians are based in Mecklenburg County and can typically service your property within the week.`}
              </p>

              {/* Services list */}
              <h3 className="font-bold text-gray-900 mb-4 text-lg">
                {isHardscape ? "Hardscape" : "Irrigation"} Services We Offer in{" "}
                {city.name}
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-8">
                {serviceList.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-gray-700">
                    <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              {/* Neighborhoods */}
              <div className="bg-gray-50 rounded-lg p-5">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="h-4 w-4 text-green-600" />
                  <h4 className="font-semibold text-gray-900">
                    Neighborhoods We Serve in {city.name}
                  </h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {city.neighborhoods.map((n) => (
                    <span
                      key={n}
                      className="bg-white border border-gray-200 text-gray-600 text-xs px-2 py-1 rounded"
                    >
                      {n}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <LeadForm
                heading={`Free ${isHardscape ? "Hardscape" : "Irrigation"} Quote in ${city.name}`}
                subheading={`We serve all of ${city.name} and surrounding ${city.county} County areas. Get your free estimate today.`}
                defaultCity={city.name}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Related service cards */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Our {isHardscape ? "Hardscape" : "Irrigation"} Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group bg-white rounded-xl border border-gray-200 p-6 hover:border-[#1a4d2e]/30 hover:shadow-md transition-all"
              >
                {(() => { const Icon = serviceIconMap[service.icon]; return Icon ? <Icon className="h-6 w-6 mb-3" style={{ color: "#1a4d2e" }} /> : null; })()}
                <h3 className="font-semibold text-[#1a1a1a] mb-2 group-hover:text-[#1a4d2e] transition-colors">
                  {service.name}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {service.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ReviewsWidget />

      <FAQSection faqs={faqs} heading={`${isHardscape ? "Hardscape" : "Irrigation"} FAQ — ${city.name}, NC`} />

      {/* Final CTA */}
      <section className="py-16 bg-green-800 text-white text-center">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="text-3xl font-bold mb-4">
            Ready to transform your {city.name} property?
          </h2>
          <p className="text-green-200 mb-8">
            Get a free on-site estimate from Mecklenburg County&apos;s most trusted{" "}
            {isHardscape ? "hardscape" : "irrigation"} contractor.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-white text-green-800 hover:bg-green-50 font-bold px-10">
                Get Free Quote
              </Button>
            </Link>
            <a href={SITE_CONFIG.phoneHref}>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-green-700 font-bold px-10"
              >
                <Phone className="h-5 w-5 mr-2" />
                {SITE_CONFIG.phone}
              </Button>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
