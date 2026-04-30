import type { Metadata } from "next";
import Link from "next/link";
import {
  Phone, ArrowRight, CheckCircle2, Star,
  ClipboardList, PenTool, HardHat, ThumbsUp,
  Shield, Award, Clock,
  Layers, Building2, ChefHat, Milestone, Flame, TreePine, Droplets, Wrench, Snowflake, Leaf,
} from "lucide-react";
import { LeadForm } from "@/components/sections/LeadForm";
import { ReviewsWidget } from "@/components/sections/ReviewsWidget";
import { FAQSection } from "@/components/sections/FAQSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/schema";
import { SITE_CONFIG } from "@/lib/seo";
import { cities } from "@/data/cities";

export const metadata: Metadata = {
  title: "Hardscape & Irrigation Contractor Charlotte NC | LAPlandscaping | Free Quote",
  description:
    "LAPlandscaping is Mecklenburg County's premier hardscape and irrigation contractor. Paver patios, retaining walls, outdoor kitchens & sprinkler systems. Serving Charlotte, Huntersville, Cornelius, Davidson & Matthews NC.",
  alternates: { canonical: SITE_CONFIG.url },
};

const homeFaqs = [
  { question: "What areas of Mecklenburg County do you serve?", answer: "LAPlandscaping serves Charlotte, Huntersville, Cornelius, Davidson, and Matthews NC. We cover all of Mecklenburg County and select surrounding areas." },
  { question: "Do you show prices on your website?", answer: "No — every project is custom-designed for your specific property, needs, and style. We provide free on-site estimates after a brief consultation. Contact us to schedule yours." },
  { question: "Are you licensed and insured in North Carolina?", answer: "Yes. LAPlandscaping is fully licensed as a landscape contractor in North Carolina and carries comprehensive general liability insurance. We're happy to provide proof of insurance on request." },
  { question: "How long does a typical hardscape project take?", answer: "Most paver patio and retaining wall projects take 3–7 business days. Larger outdoor living spaces may take 2–3 weeks. We give you a firm timeline before we start." },
  { question: "Do you offer free estimates?", answer: "Yes — all estimates are free and include an on-site visit. Fill out our quote form or call us to schedule. We typically respond within 24 hours." },
];

const stats = [
  { value: "10+", label: "Years Experience" },
  { value: "500+", label: "Projects Completed" },
  { value: "5.0★", label: "Google Rating" },
  { value: "100%", label: "Satisfaction Guaranteed" },
];

const hardscapeNav = [
  { name: "Paver Patios", href: "/services/paver-patios", Icon: Layers },
  { name: "Retaining Walls", href: "/services/retaining-walls", Icon: Building2 },
  { name: "Outdoor Kitchens", href: "/services/outdoor-kitchens", Icon: ChefHat },
  { name: "Paver Driveways", href: "/services/paver-driveways", Icon: Milestone },
  { name: "Fire Pits & Fireplaces", href: "/services/fire-pits", Icon: Flame },
  { name: "Outdoor Living Spaces", href: "/services/outdoor-living-spaces", Icon: TreePine },
];

const irrigationNav = [
  { name: "Irrigation Installation", href: "/services/irrigation-installation", Icon: Droplets },
  { name: "Irrigation Repair", href: "/services/irrigation-repair", Icon: Wrench },
  { name: "Irrigation Winterization", href: "/services/irrigation-winterization", Icon: Snowflake },
  { name: "Sod Installation", href: "/services/sod-installation", Icon: Leaf },
];

const process = [
  { step: "01", Icon: Phone, title: "Free Consultation", desc: "We meet at your property, listen to your vision, and assess the site at no cost to you." },
  { step: "02", Icon: PenTool, title: "Custom Design", desc: "We create a plan tailored to your space, style, and budget with material samples and layout options." },
  { step: "03", Icon: HardHat, title: "Expert Installation", desc: "Our experienced crew executes your project on schedule with daily cleanup and progress updates." },
  { step: "04", Icon: ClipboardList, title: "Final Walkthrough", desc: "We walk through every detail with you and don't consider it done until you're fully satisfied." },
];

const trustItems = [
  { Icon: Shield, title: "Licensed & Insured", desc: "NC licensed contractor. Full liability + workers comp." },
  { Icon: Award, title: "10+ Years Experience", desc: "Serving Mecklenburg County homeowners since 2013." },
  { Icon: Clock, title: "On-Time Delivery", desc: "Every project completed on schedule, as promised." },
  { Icon: ThumbsUp, title: "100% Satisfaction", desc: "We don't finish until you're proud of the result." },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(homeFaqs)} />

      {/* ─── HERO ──────────────────────────────────────────────────────── */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{
          backgroundImage:
            "linear-gradient(105deg, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0.22) 100%), url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center 30%",
        }}
      >
        <div className="absolute inset-0 bg-[#0d2b17]/30 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 py-32 md:py-40 w-full">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-7">
              <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-xs font-semibold px-4 py-2 rounded-full tracking-wide">
                <span className="w-1.5 h-1.5 rounded-full bg-[#d4a017]" />
                Charlotte · Huntersville · Cornelius · Davidson · Matthews
              </span>
            </div>

            <h1 className="font-serif font-bold text-white leading-[1.08] tracking-tight mb-6"
                style={{ fontSize: "clamp(2.8rem, 6vw, 4.5rem)" }}>
              Mecklenburg County&apos;s Premier
              <br />
              <span style={{ color: "#d4a017" }}>Hardscape</span> &amp; Irrigation
              <br />
              Experts
            </h1>

            <p className="text-white/75 text-lg md:text-xl leading-relaxed mb-5 max-w-2xl font-light">
              Custom paver patios, retaining walls, outdoor kitchens, and professional irrigation systems — designed and built by a locally owned team with 10+ years in Mecklenburg County.
            </p>

            <div className="flex items-center gap-3 mb-10">
              <div className="flex">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 text-[#d4a017] fill-[#d4a017]" />)}
              </div>
              <span className="text-white font-semibold text-sm">5.0</span>
              <span className="text-white/50 text-sm">· 100+ Google Reviews · Licensed &amp; Insured in NC</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 font-semibold text-base px-9 py-4 rounded-lg text-white transition-all duration-200 hover:opacity-90 hover:-translate-y-px"
                style={{ backgroundColor: "#1a4d2e", boxShadow: "0 4px 24px rgba(26,77,46,0.55)" }}
              >
                Get Free Quote
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/gallery"
                className="inline-flex items-center justify-center gap-2 font-semibold text-base px-9 py-4 rounded-lg text-white border-2 border-white/35 hover:border-white/70 hover:bg-white/10 transition-all duration-200"
              >
                View Our Work
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-30">
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-white" />
        </div>
      </section>

      {/* ─── STATS BAR ─────────────────────────────────────────────────── */}
      <section style={{ backgroundColor: "#1a4d2e" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col items-center justify-center py-8 px-4 text-center">
                <span className="text-3xl md:text-4xl font-bold font-serif tracking-tight" style={{ color: "#d4a017" }}>{s.value}</span>
                <span className="text-white/60 text-sm mt-1.5 font-medium tracking-wide">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TRUST BAR ─────────────────────────────────────────────────── */}
      <section className="py-14 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {trustItems.map(({ Icon, title, desc }) => (
              <div key={title} className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: "#f0f7f3" }}>
                  <Icon className="h-5 w-5" style={{ color: "#1a4d2e" }} />
                </div>
                <div>
                  <p className="font-semibold text-[#1a1a1a] text-sm mb-0.5">{title}</p>
                  <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SERVICES ──────────────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.15em] mb-3" style={{ color: "#1a4d2e" }}>What We Do</p>
            <h2 className="font-serif font-bold text-[#1a1a1a] tracking-tight mb-4" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Hardscape &amp; Irrigation Services
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              From custom paver patios to full irrigation systems — every service delivered with precision across Mecklenburg County.
            </p>
          </div>

          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-gray-400 mb-5">Hardscape</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {hardscapeNav.map(({ name, href, Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className="group flex items-start gap-4 bg-white rounded-xl border border-gray-200 p-5 hover:border-[#1a4d2e]/30 hover:shadow-[0_8px_24px_rgba(26,77,46,0.1)] transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:bg-[#1a4d2e]" style={{ backgroundColor: "#f0f7f3" }}>
                    <Icon className="h-5 w-5 transition-colors duration-300 group-hover:text-white" style={{ color: "#1a4d2e" }} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1a1a1a] text-sm mb-1 group-hover:text-[#1a4d2e] transition-colors">{name}</h3>
                    <span className="flex items-center gap-1 text-xs font-medium text-[#1a4d2e] opacity-0 group-hover:opacity-100 transition-all duration-200">
                      Learn more <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-gray-400 mb-5">Irrigation &amp; Landscape</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {irrigationNav.map(({ name, href, Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className="group flex items-start gap-4 bg-white rounded-xl border border-gray-200 p-5 hover:border-[#2d6a4f]/30 hover:shadow-[0_8px_24px_rgba(45,106,79,0.1)] transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:bg-[#2d6a4f]" style={{ backgroundColor: "#e8f4ee" }}>
                    <Icon className="h-5 w-5 transition-colors duration-300 group-hover:text-white" style={{ color: "#2d6a4f" }} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1a1a1a] text-sm mb-1 group-hover:text-[#2d6a4f] transition-colors">{name}</h3>
                    <span className="flex items-center gap-1 text-xs font-medium text-[#2d6a4f] opacity-0 group-hover:opacity-100 transition-all duration-200">
                      Learn more <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── CITIES ────────────────────────────────────────────────────── */}
      <section className="py-24" style={{ backgroundColor: "#f7faf7" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.15em] mb-3" style={{ color: "#1a4d2e" }}>Where We Work</p>
            <h2 className="font-serif font-bold text-[#1a1a1a] tracking-tight mb-4" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Serving All of Mecklenburg County
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">Locally based and deeply familiar with every community, HOA, and neighborhood we serve.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {cities.map((city, idx) => (
              <Link
                key={city.slug}
                href={`/${city.slug}-nc`}
                className="group rounded-2xl overflow-hidden bg-white border border-gray-200 hover:border-[#1a4d2e]/25 hover:shadow-[0_12px_40px_rgba(26,77,46,0.1)] transition-all duration-300"
              >
                <div
                  className="px-7 py-6 relative overflow-hidden"
                  style={{
                    background: idx % 2 === 0
                      ? "linear-gradient(135deg, #1a4d2e 0%, #2d6a4f 100%)"
                      : "linear-gradient(135deg, #153d25 0%, #1a4d2e 100%)",
                  }}
                >
                  <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full bg-white/5" />
                  <div className="absolute right-2 -bottom-8 w-20 h-20 rounded-full bg-white/5" />
                  <h3 className="text-white font-serif font-bold text-xl relative z-10">{city.name}, NC</h3>
                  <p className="text-white/55 text-sm mt-0.5 relative z-10">{city.county} County</p>
                </div>
                <div className="px-7 py-5">
                  <p className="text-gray-500 text-sm leading-relaxed mb-4">{city.description.slice(0, 110)}…</p>
                  <span className="flex items-center gap-1.5 text-sm font-semibold group-hover:gap-2.5 transition-all duration-200" style={{ color: "#1a4d2e" }}>
                    View all services
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── OUR PROCESS ───────────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-xs font-bold uppercase tracking-[0.15em] mb-3" style={{ color: "#1a4d2e" }}>How It Works</p>
            <h2 className="font-serif font-bold text-[#1a1a1a] tracking-tight mb-4" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Our Simple 4-Step Process
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">From first call to final walkthrough — we make the entire experience seamless.</p>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="hidden lg:block absolute top-9 left-[calc(12.5%+2.5rem)] right-[calc(12.5%+2.5rem)] h-px bg-gradient-to-r from-[#d4a017]/20 via-[#d4a017]/60 to-[#d4a017]/20" />
            {process.map(({ step, Icon, title, desc }, i) => (
              <div key={step} className="flex flex-col items-start">
                <div className="relative mb-6">
                  <div className="w-[72px] h-[72px] rounded-2xl flex items-center justify-center shadow-[0_4px_20px_rgba(26,77,46,0.2)]" style={{ backgroundColor: "#1a4d2e" }}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <span className="absolute -top-2.5 -right-2.5 w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-black text-white shadow-sm" style={{ backgroundColor: "#d4a017" }}>
                    {i + 1}
                  </span>
                </div>
                <h3 className="font-serif font-bold text-[#1a1a1a] text-lg mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 font-semibold text-sm px-8 py-3.5 rounded-lg text-white transition-all duration-200 hover:opacity-90"
              style={{ backgroundColor: "#1a4d2e" }}
            >
              Start with a Free Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── WHY US + LEAD FORM ────────────────────────────────────────── */}
      <section className="py-24" style={{ backgroundColor: "#f7faf7" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] mb-3" style={{ color: "#1a4d2e" }}>Why LAPlandscaping</p>
              <h2 className="font-serif font-bold text-[#1a1a1a] tracking-tight mb-5" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)" }}>
                Mecklenburg County&apos;s Most Trusted Outdoor Contractor
              </h2>
              <p className="text-gray-500 text-lg mb-8 leading-relaxed">
                Locally owned, not a franchise. You work directly with our team from the first estimate through the final walkthrough.
              </p>
              <ul className="space-y-4">
                {[
                  "Locally owned in Mecklenburg County since 2013",
                  "Licensed landscape contractor — State of North Carolina",
                  "Fully insured: general liability + workers compensation",
                  "Free on-site estimates — never a fee to get a quote",
                  "No prices shown online — every project is custom-quoted",
                  "100+ five-star Google reviews",
                  "On-time, on-budget completion — guaranteed",
                  "Familiar with HOA requirements in all 5 cities we serve",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" style={{ color: "#1a4d2e" }} />
                    <span className="text-[#374151] text-[15px]">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-9 flex flex-wrap gap-3">
                {["Licensed & Insured", "5-Star Rated", "Free Estimates", "10+ Years"].map((badge) => (
                  <span key={badge} className="inline-flex items-center gap-1.5 bg-white border border-gray-200 rounded-full px-4 py-2 text-sm font-medium text-[#1a1a1a] shadow-sm">
                    <CheckCircle2 className="h-3.5 w-3.5" style={{ color: "#1a4d2e" }} /> {badge}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <LeadForm
                heading="Get Your Free Quote"
                subheading="No prices shown. Every project is custom. We'll contact you within 24 hours."
                className="shadow-[0_8px_40px_rgba(26,77,46,0.1)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─── REVIEWS ───────────────────────────────────────────────────── */}
      <ReviewsWidget />

      {/* ─── FAQ ───────────────────────────────────────────────────────── */}
      <FAQSection faqs={homeFaqs} />

      {/* ─── BOTTOM CTA ────────────────────────────────────────────────── */}
      <section
        className="py-28 text-white relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #1a4d2e 0%, #153d25 55%, #0e2b1b 100%)" }}
      >
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/[0.04] pointer-events-none" />
        <div className="absolute -bottom-36 -left-20 w-80 h-80 rounded-full bg-white/[0.04] pointer-events-none" />
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <p className="text-[#d4a017] font-semibold text-xs uppercase tracking-[0.2em] mb-5">Free Estimate · No Obligation</p>
          <h2 className="font-serif font-bold tracking-tight mb-5 leading-tight" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
            Ready to transform your outdoor space?
          </h2>
          <p className="text-white/65 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
            Join 500+ Mecklenburg County homeowners who trust LAPlandscaping with their most important outdoor projects.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white font-semibold text-base px-10 py-4 rounded-lg hover:bg-gray-50 transition-all duration-200 shadow-[0_4px_20px_rgba(0,0,0,0.2)]"
              style={{ color: "#1a4d2e" }}
            >
              Get Free Quote
              <ArrowRight className="h-5 w-5" />
            </Link>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white font-semibold text-base px-10 py-4 rounded-lg hover:border-white/65 hover:bg-white/10 transition-all duration-200"
            >
              <Phone className="h-5 w-5" />
              {SITE_CONFIG.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
