import type { Metadata } from "next";
import { CityPageTemplate } from "@/components/city/CityPageTemplate";
import { cityMap } from "@/data/cities";
import { hardscapeServices } from "@/data/services";
import { buildMetadata, cityHardscapeTitle, cityHardscapeDescription } from "@/lib/seo";

const city = cityMap["cornelius"];

export const metadata: Metadata = buildMetadata({
  title: cityHardscapeTitle(city.name),
  description: cityHardscapeDescription(city.name),
  path: `/${city.hardscapeSlug}`,
});

const faqs = [
  {
    question: "Do you do hardscape work in Cornelius, NC?",
    answer:
      "Yes — LAPlandscaping serves all of Cornelius including The Peninsula, Antiquity, and Jetton Road waterfront areas. We build paver patios, retaining walls, outdoor kitchens, and full outdoor living spaces.",
  },
  {
    question: "Can you build an outdoor living space on a Lake Norman property in Cornelius?",
    answer:
      "Absolutely. We specialize in waterfront outdoor living spaces in Cornelius and have built patios, fire pits, and outdoor kitchens on Lake Norman properties throughout the area.",
  },
  {
    question: "Do you handle HOA approvals for hardscape projects in Cornelius?",
    answer:
      "Yes — we're familiar with HOA requirements in Cornelius neighborhoods including The Peninsula. We advise on materials and designs that meet community standards before we build.",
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
