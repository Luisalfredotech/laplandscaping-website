import type { Metadata } from "next";
import { CityPageTemplate } from "@/components/city/CityPageTemplate";
import { cityMap } from "@/data/cities";
import { irrigationServices } from "@/data/services";
import { buildMetadata, cityIrrigationTitle, cityIrrigationDescription } from "@/lib/seo";

const city = cityMap["huntersville"];

export const metadata: Metadata = buildMetadata({
  title: cityIrrigationTitle(city.name),
  description: cityIrrigationDescription(city.name),
  path: `/${city.irrigationSlug}`,
});

const faqs = [
  {
    question: "Do you install irrigation systems in Huntersville, NC?",
    answer:
      "Yes — LAPlandscaping installs complete sprinkler and irrigation systems for Huntersville homes. We design zone-by-zone coverage and use Rain Bird and Hunter equipment.",
  },
  {
    question: "Can you repair my irrigation system in Huntersville?",
    answer:
      "Yes. We repair all irrigation brands in Huntersville including broken heads, leaking valves, damaged pipes, and failed controllers. Most repairs are completed same-week.",
  },
  {
    question: "Do you provide irrigation winterization in Huntersville?",
    answer:
      "Yes — we provide sprinkler blow-out and winterization throughout Huntersville each fall. Schedule early in October to ensure availability before the first freeze.",
  },
  {
    question: "How quickly can you come out for an irrigation estimate in Huntersville?",
    answer:
      "We typically schedule free estimates within 2–3 business days throughout Huntersville and the Lake Norman area.",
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
