import type { Metadata } from "next";
import { CityPageTemplate } from "@/components/city/CityPageTemplate";
import { cityMap } from "@/data/cities";
import { hardscapeServices } from "@/data/services";
import { buildMetadata, cityHardscapeTitle, cityHardscapeDescription } from "@/lib/seo";

const city = cityMap["davidson"];

export const metadata: Metadata = buildMetadata({
  title: cityHardscapeTitle(city.name),
  description: cityHardscapeDescription(city.name),
  path: `/${city.hardscapeSlug}`,
});

const faqs = [
  {
    question: "Do you serve Davidson, NC for hardscape projects?",
    answer:
      "Yes — LAPlandscaping serves all of Davidson including Downtown Davidson, River Run, Davidson Landing, and Lake Norman waterfront properties.",
  },
  {
    question: "Can you build a paver patio that complements Davidson's historic character?",
    answer:
      "Absolutely. We work with natural stone, brick, and traditional paver styles that complement Davidson's historic aesthetic while creating durable modern outdoor spaces.",
  },
  {
    question: "Do you need a permit for a patio in Davidson, NC?",
    answer:
      "Minor patios typically don't require permits in Davidson, but structures like outdoor kitchens, pergolas, and retaining walls over a certain height may. We handle all permit questions before starting.",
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
