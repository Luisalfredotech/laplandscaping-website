import type { Metadata } from "next";
import Link from "next/link";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FAQSection } from "@/components/sections/FAQSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "FAQ | Hardscape & Irrigation Questions | LAPlandscaping Charlotte NC",
  description:
    "Frequently asked questions about hardscape and irrigation services in Charlotte, Huntersville, Cornelius, Davidson & Matthews NC. LAPlandscaping answers your questions.",
  path: "/faq",
});

const faqs = [
  {
    question: "What areas do you serve?",
    answer:
      "LAPlandscaping serves Charlotte, Huntersville, Cornelius, Davidson, and Matthews — all within Mecklenburg County, NC.",
  },
  {
    question: "Do you show prices on your website?",
    answer:
      "No. Every project is custom-designed and priced based on your specific property, materials, and scope. We provide free on-site estimates with no obligation.",
  },
  {
    question: "Are you licensed and insured in North Carolina?",
    answer:
      "Yes. We are a licensed landscape contractor in North Carolina and carry general liability insurance and workers compensation. We provide proof of insurance on request.",
  },
  {
    question: "How long does a paver patio installation take?",
    answer:
      "Most paver patio projects in Charlotte NC take 3–7 business days depending on size and complexity. We handle excavation, base prep, and installation.",
  },
  {
    question: "Do I need a permit for a patio or retaining wall in Mecklenburg County?",
    answer:
      "Smaller patios generally don't require permits. Retaining walls over 4 feet and structures like outdoor kitchens and pergolas often do. We advise you on permitting for every project.",
  },
  {
    question: "What irrigation brands do you install?",
    answer:
      "We install and service Rain Bird, Hunter, and Toro irrigation systems. These are the industry-leading brands used by professional irrigation contractors throughout the Carolinas.",
  },
  {
    question: "How much does a sprinkler system cost in Charlotte NC?",
    answer:
      "We don't list prices — every irrigation system is sized and quoted based on your yard's zones and square footage. Contact us for a free on-site estimate.",
  },
  {
    question: "When should I winterize my sprinkler system in Charlotte?",
    answer:
      "Schedule winterization in October or early November. Charlotte's first average freeze is around November 15. We perform blow-outs with commercial air compressors.",
  },
  {
    question: "What type of grass (sod) is best for Charlotte, NC?",
    answer:
      "Bermuda grass thrives in Charlotte's hot summers and handles heavy use. Zoysia is ideal for lower-maintenance yards. Fescue is best for shaded areas.",
  },
  {
    question: "Do you do hardscape and irrigation together?",
    answer:
      "Yes — many clients hire us for both. We can coordinate irrigation installation before or after hardscape installation to avoid disrupting finished work.",
  },
  {
    question: "How do I request a free estimate?",
    answer:
      "Fill out the form on our Contact page, or call us directly. We respond within 24 hours and schedule a free on-site visit at your convenience.",
  },
  {
    question: "Do you work with HOAs in Huntersville and Cornelius?",
    answer:
      "Yes — we are familiar with HOA requirements in most Lake Norman area communities including Birkdale, The Peninsula, Northstone, River Run, and others. We advise on compliant materials and designs.",
  },
];

export default function FAQPage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />

      <section className="py-12 bg-green-800 text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-3">Frequently Asked Questions</h1>
          <p className="text-green-200 max-w-xl mx-auto">
            Common questions about hardscape and irrigation services in Mecklenburg County, NC.
          </p>
        </div>
      </section>

      <FAQSection faqs={faqs} heading="Hardscape & Irrigation FAQ" />

      <section className="py-16 bg-green-800 text-white text-center">
        <div className="container mx-auto px-4 max-w-xl">
          <h2 className="text-2xl font-bold mb-4">Still have questions?</h2>
          <p className="text-green-200 mb-6">Call us or fill out our contact form — we&apos;re happy to help.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-white text-green-800 hover:bg-green-50 font-bold">Get Free Quote</Button>
            </Link>
            <a href={SITE_CONFIG.phoneHref}>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-green-700 font-bold">
                <Phone className="h-5 w-5 mr-2" />{SITE_CONFIG.phone}
              </Button>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
