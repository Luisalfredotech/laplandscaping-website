import type { Metadata } from "next";
import { CityPageTemplate } from "@/components/city/CityPageTemplate";
import { cityMap } from "@/data/cities";
import { irrigationServices } from "@/data/services";
import { buildMetadata, cityIrrigationTitle, cityIrrigationDescription } from "@/lib/seo";

const city = cityMap["cornelius"];

export const metadata: Metadata = buildMetadata({
  title: cityIrrigationTitle(city.name),
  description: cityIrrigationDescription(city.name),
  path: `/${city.irrigationSlug}`,
});

const faqs = [
  {
    question: "Do you install irrigation systems in Cornelius, NC?",
    answer:
      "Yes — we design and install complete sprinkler systems for Cornelius residential properties. Our systems use Rain Bird and Hunter controllers with smart weather-based scheduling.",
  },
  {
    question: "Can you service my existing irrigation system in Cornelius?",
    answer:
      "Yes. We repair, maintain, and upgrade all irrigation systems in Cornelius regardless of brand. We also offer seasonal start-up and winterization services.",
  },
];

export default function Page() {
  return (
    <CityPageTemplate
      city={city}
      serviceType="irrigation"
      services={irrigationServices}
      faqs={faqs}
    />
  );
}
