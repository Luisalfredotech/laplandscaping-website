import Link from "next/link";
import { ArrowRight, Phone, MapPin, CheckCircle2,
  Layers, Building2, ChefHat, Milestone, Flame, TreePine, Droplets, Wrench, Snowflake, Leaf,
} from "lucide-react";
import { LeadForm } from "@/components/sections/LeadForm";
import { ReviewsWidget } from "@/components/sections/ReviewsWidget";
import { FAQSection } from "@/components/sections/FAQSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { serviceSchema, breadcrumbSchema } from "@/lib/schema";
import { SITE_CONFIG } from "@/lib/seo";
import type { City } from "@/data/cities";

const hardscapeServices = [
  { name: "Paver Patios", href: "/services/paver-patios", Icon: Layers, desc: "Custom paver patio design and installation." },
  { name: "Retaining Walls", href: "/services/retaining-walls", Icon: Building2, desc: "Erosion control and terraced landscapes." },
  { name: "Outdoor Kitchens", href: "/services/outdoor-kitchens", Icon: ChefHat, desc: "Full outdoor kitchen design and build." },
  { name: "Paver Driveways", href: "/services/paver-driveways", Icon: Milestone, desc: "Lasting curb appeal with paver driveways." },
  { name: "Fire Pits & Fireplaces", href: "/services/fire-pits", Icon: Flame, desc: "Custom fire features for year-round use." },
  { name: "Outdoor Living Spaces", href: "/services/outdoor-living-spaces", Icon: TreePine, desc: "Complete outdoor room design and build." },
];

const irrigationServices = [
  { name: "Irrigation Installation", href: "/services/irrigation-installation", Icon: Droplets, desc: "New sprinkler system design and install." },
  { name: "Irrigation Repair", href: "/services/irrigation-repair", Icon: Wrench, desc: "Fast repair for all brands and systems." },
  { name: "Irrigation Winterization", href: "/services/irrigation-winterization", Icon: Snowflake, desc: "Sprinkler blow-out service every fall." },
  { name: "Sod Installation", href: "/services/sod-installation", Icon: Leaf, desc: "Instant lawn with Bermuda, Zoysia or Fescue." },
];

interface CityHubTemplateProps {
  city: City;
  faqs: { question: string; answer: string }[];
}

export function CityHubTemplate({ city, faqs }: CityHubTemplateProps) {
  const pageUrl = `${SITE_CONFIG.url}/${city.slug}-nc`;

  const schemaData = [
    serviceSchema(
      `Hardscape & Irrigation Contractor ${city.name} NC`,
      `LAPlandscaping provides hardscape and irrigation services in ${city.name}, NC — paver patios, retaining walls, outdoor kitchens, sprinkler systems, and more.`,
      pageUrl
    ),
    breadcrumbSchema([
      { name: "Home", url: SITE_CONFIG.url },
      { name: `${city.name}, NC`, url: pageUrl },
    ]),
  ];

  return (
    <>
      <JsonLd data={schemaData} />

      {/* Hero */}
      <section
        className="relative py-24 md:py-32 text-white overflow-hidden"
        style={{ background: "linear-gradient(135deg, #1a4d2e 0%, #153d25 60%, #0e2b1b 100%)" }}
      >
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-white/[0.04] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex items-center gap-2 mb-5">
            <span className="bg-white/10 border border-white/20 text-white/85 text-xs font-semibold px-3 py-1.5 rounded-full tracking-wide">
              {city.county} County, NC
            </span>
          </div>
          <h1 className="font-serif font-bold text-white tracking-tight mb-5 max-w-3xl leading-tight" style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)" }}>
            Hardscape &amp; Irrigation<br />Contractor in {city.name}, NC
          </h1>
          <p className="text-white/70 text-lg max-w-xl mb-8 leading-relaxed">
            LAPlandscaping serves all of {city.name} with paver patios, retaining walls, outdoor kitchens, and professional irrigation systems. Locally owned, licensed &amp; insured.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/contact" className="inline-flex items-center gap-2 bg-[#d4a017] hover:bg-[#b8891a] text-white font-semibold px-8 py-3.5 rounded-lg transition-all duration-200">
              Get Free Quote <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={SITE_CONFIG.phoneHref} className="inline-flex items-center gap-2 border-2 border-white/30 hover:border-white/65 text-white font-semibold px-8 py-3.5 rounded-lg transition-all duration-200 hover:bg-white/10">
              <Phone className="h-4 w-4" /> {SITE_CONFIG.phone}
            </a>
          </div>
        </div>
      </section>

      {/* Intro + Form */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] mb-3" style={{ color: "#1a4d2e" }}>
                Serving {city.name}, NC
              </p>
              <h2 className="font-serif font-bold text-[#1a1a1a] tracking-tight mb-5" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)" }}>
                Your Local Outdoor Contractor in {city.name}
              </h2>
              <p className="text-gray-500 leading-relaxed mb-5">{city.description}</p>
              <p className="text-gray-500 leading-relaxed mb-7">
                LAPlandscaping serves homeowners throughout {city.name} with expert hardscape design, construction, and irrigation services. Every project starts with a free on-site estimate and ends with a property you&apos;re proud of.
              </p>

              <div className="bg-[#f7faf7] border border-[#e5ede8] rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="h-4 w-4" style={{ color: "#1a4d2e" }} />
                  <h3 className="font-semibold text-[#1a1a1a] text-sm">Neighborhoods We Serve in {city.name}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {city.neighborhoods.map((n) => (
                    <span key={n} className="bg-white border border-gray-200 text-gray-600 text-xs px-3 py-1.5 rounded-full">
                      {n}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <LeadForm
              heading={`Free Quote in ${city.name}`}
              subheading={`Serving all of ${city.name} and ${city.county} County. No obligation estimate.`}
              defaultCity={city.name}
              className="shadow-[0_8px_40px_rgba(26,77,46,0.1)]"
            />
          </div>
        </div>
      </section>

      {/* Hardscape services */}
      <section className="py-20" style={{ backgroundColor: "#f7faf7" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.15em] mb-2" style={{ color: "#1a4d2e" }}>In {city.name}, NC</p>
            <h2 className="font-serif font-bold text-[#1a1a1a] tracking-tight" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.4rem)" }}>
              Hardscape Services
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
            {hardscapeServices.map(({ name, href, Icon, desc }) => (
              <Link
                key={href}
                href={href}
                className="group flex items-start gap-4 bg-white rounded-xl border border-gray-200 p-5 hover:border-[#1a4d2e]/30 hover:shadow-[0_8px_24px_rgba(26,77,46,0.1)] transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-[#1a4d2e] transition-colors duration-300" style={{ backgroundColor: "#f0f7f3" }}>
                  <Icon className="h-5 w-5 group-hover:text-white transition-colors duration-300" style={{ color: "#1a4d2e" }} />
                </div>
                <div>
                  <h3 className="font-semibold text-[#1a1a1a] text-sm mb-1 group-hover:text-[#1a4d2e] transition-colors">{name}</h3>
                  <p className="text-gray-400 text-xs leading-relaxed">{desc}</p>
                  <span className="flex items-center gap-1 text-xs font-medium mt-2 text-[#1a4d2e] opacity-0 group-hover:opacity-100 transition-all duration-200">
                    Learn more <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.15em] mb-2" style={{ color: "#2d6a4f" }}>In {city.name}, NC</p>
            <h2 className="font-serif font-bold text-[#1a1a1a] tracking-tight" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.4rem)" }}>
              Irrigation &amp; Landscape Services
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {irrigationServices.map(({ name, href, Icon, desc }) => (
              <Link
                key={href}
                href={href}
                className="group flex items-start gap-4 bg-white rounded-xl border border-gray-200 p-5 hover:border-[#2d6a4f]/30 hover:shadow-[0_8px_24px_rgba(45,106,79,0.1)] transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-[#2d6a4f] transition-colors duration-300" style={{ backgroundColor: "#e8f4ee" }}>
                  <Icon className="h-5 w-5 group-hover:text-white transition-colors duration-300" style={{ color: "#2d6a4f" }} />
                </div>
                <div>
                  <h3 className="font-semibold text-[#1a1a1a] text-sm mb-1 group-hover:text-[#2d6a4f] transition-colors">{name}</h3>
                  <p className="text-gray-400 text-xs leading-relaxed">{desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us for this city */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-serif font-bold text-[#1a1a1a] tracking-tight mb-8" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)" }}>
            Why {city.name} Homeowners Choose LAPlandscaping
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
            {[
              "Locally based in Mecklenburg County — not a franchise",
              `Familiar with ${city.name} HOA requirements and permit processes`,
              "Licensed landscape contractor in North Carolina",
              "Fully insured: general liability + workers compensation",
              "Free on-site estimate — no obligation, no hidden fees",
              "100+ five-star Google reviews from NC homeowners",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 bg-[#f7faf7] rounded-xl p-4">
                <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" style={{ color: "#1a4d2e" }} />
                <span className="text-[#374151] text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ReviewsWidget />

      <FAQSection faqs={faqs} heading={`Hardscape & Irrigation FAQ — ${city.name}, NC`} />

      {/* Bottom CTA */}
      <section className="py-20 text-center text-white" style={{ background: "linear-gradient(135deg, #1a4d2e 0%, #153d25 100%)" }}>
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="font-serif font-bold tracking-tight mb-4" style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)" }}>
            Ready to transform your {city.name} property?
          </h2>
          <p className="text-white/65 mb-8 text-lg">
            Get a free estimate from Mecklenburg County&apos;s most trusted hardscape and irrigation contractor.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white font-semibold px-10 py-4 rounded-lg hover:bg-gray-50 transition-all"
              style={{ color: "#1a4d2e" }}
            >
              Get Free Quote <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white font-semibold px-10 py-4 rounded-lg hover:border-white/65 hover:bg-white/10 transition-all"
            >
              <Phone className="h-4 w-4" /> {SITE_CONFIG.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
