import Link from "next/link";
import { CheckCircle2, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Hero } from "@/components/sections/Hero";
import { LeadForm } from "@/components/sections/LeadForm";
import { TrustBar } from "@/components/sections/TrustBar";
import { FAQSection } from "@/components/sections/FAQSection";
import { ReviewsWidget } from "@/components/sections/ReviewsWidget";
import { JsonLd } from "@/components/seo/JsonLd";
import { serviceSchema, breadcrumbSchema } from "@/lib/schema";
import { SITE_CONFIG } from "@/lib/seo";
import { cities } from "@/data/cities";
import type { Service } from "@/data/services";

interface ServicePageTemplateProps {
  service: Service;
  heroImage?: string;
}

export function ServicePageTemplate({
  service,
  heroImage = "/images/hero-bg.jpg",
}: ServicePageTemplateProps) {
  const pageUrl = `${SITE_CONFIG.url}/services/${service.slug}`;

  const schemaData = [
    serviceSchema(service.name, service.longDescription, pageUrl),
    breadcrumbSchema([
      { name: "Home", url: SITE_CONFIG.url },
      { name: "Services", url: `${SITE_CONFIG.url}/services` },
      { name: service.name, url: pageUrl },
    ]),
  ];

  return (
    <>
      <JsonLd data={schemaData} />

      <Hero
        heading={`${service.name} in Charlotte, NC`}
        subheading={`Professional ${service.name.toLowerCase()} services across Mecklenburg County. Serving Charlotte, Huntersville, Cornelius, Davidson & Matthews NC.`}
        badge={service.name}
        backgroundImage={heroImage}
      />

      <TrustBar />

      {/* Main content + form */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <span className="text-green-700 font-semibold text-sm uppercase tracking-wide">
                {service.category === "hardscape"
                  ? "Hardscape Services"
                  : service.category === "irrigation"
                  ? "Irrigation Services"
                  : "Landscape Services"}
              </span>
              <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-4">
                {service.name} — Charlotte, NC &amp; Mecklenburg County
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                {service.longDescription}
              </p>

              {/* Benefits */}
              <h3 className="font-bold text-gray-900 mb-4">
                Why Choose LAPlandscaping for {service.name}?
              </h3>
              <ul className="space-y-3 mb-8">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-gray-700">
                    <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              {/* Service areas for this service */}
              <div className="bg-green-50 border border-green-100 rounded-lg p-5">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="h-4 w-4 text-green-700" />
                  <h4 className="font-semibold text-green-900">
                    Cities We Serve
                  </h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cities.map((city) => (
                    <Link
                      key={city.slug}
                      href={
                        service.category === "hardscape" || service.category === "landscape"
                          ? `/${city.hardscapeSlug}`
                          : `/${city.irrigationSlug}`
                      }
                      className="bg-white border border-green-200 text-green-800 text-sm px-3 py-1 rounded-full hover:bg-green-100 transition-colors"
                    >
                      {city.name}, NC
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <LeadForm
                heading={`Get a Free ${service.name} Quote`}
                subheading={`Serving Charlotte, Huntersville, Cornelius, Davidson & Matthews, NC. No obligation estimate.`}
                defaultService={service.name}
              />
            </div>
          </div>
        </div>
      </section>

      <FAQSection
        faqs={service.faqs}
        heading={`${service.name} FAQ`}
      />

      <ReviewsWidget />

      {/* Final CTA */}
      <section className="py-16 bg-green-800 text-white text-center">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="text-3xl font-bold mb-4">
            Ready for your {service.name.toLowerCase()} project?
          </h2>
          <p className="text-green-200 mb-8">
            Contact Mecklenburg County&apos;s trusted contractor for a free, no-obligation estimate.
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
