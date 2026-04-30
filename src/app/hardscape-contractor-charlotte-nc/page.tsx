import type { Metadata } from "next";
import { CityPageTemplate } from "@/components/city/CityPageTemplate";
import { cityMap } from "@/data/cities";
import { hardscapeServices } from "@/data/services";
import { buildMetadata, cityHardscapeTitle, cityHardscapeDescription } from "@/lib/seo";

const city = cityMap["charlotte"];

export const metadata: Metadata = buildMetadata({
  title: cityHardscapeTitle(city.name),
  description: cityHardscapeDescription(city.name),
  path: `/${city.hardscapeSlug}`,
});

const faqs = [
  {
    question: "What hardscape services do you offer in Charlotte, NC?",
    answer:
      "LAPlandscaping offers paver patios, retaining walls, outdoor kitchens, paver driveways, fire pits, outdoor living spaces, and more throughout Charlotte and Mecklenburg County.",
  },
  {
    question: "Do you serve all Charlotte neighborhoods?",
    answer: `Yes — we serve all Charlotte neighborhoods including ${city.neighborhoods.join(", ")}, and surrounding areas.`,
  },
  {
    question: "How do I get a hardscape quote in Charlotte?",
    answer:
      "Fill out our free quote form above or call us directly. We schedule a free on-site estimate typically within 2–3 business days.",
  },
  {
    question: "Are you licensed to do hardscape work in Mecklenburg County?",
    answer:
      "Yes. LAPlandscaping is fully licensed as a landscape contractor in North Carolina and carries all required permits and insurance for hardscape projects in Charlotte and Mecklenburg County.",
  },
];

export default function Page() {
  return (
    <CityPageTemplate
      city={city}
      serviceType="hardscape"
      services={hardscapeServices}
      faqs={faqs}
    />
  );
}
