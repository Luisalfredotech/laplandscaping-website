import type { Metadata } from "next";
import { CityPageTemplate } from "@/components/city/CityPageTemplate";
import { cityMap } from "@/data/cities";
import { irrigationServices } from "@/data/services";
import { buildMetadata, cityIrrigationTitle, cityIrrigationDescription } from "@/lib/seo";

const city = cityMap["charlotte"];

export const metadata: Metadata = buildMetadata({
  title: cityIrrigationTitle(city.name),
  description: cityIrrigationDescription(city.name),
  path: `/${city.irrigationSlug}`,
});

const faqs = [
  {
    question: "Do you install new sprinkler systems in Charlotte, NC?",
    answer:
      "Yes — LAPlandscaping designs and installs complete irrigation systems for residential properties throughout Charlotte. We size each system by zone for efficient coverage.",
  },
  {
    question: "Can you repair my existing irrigation system in Charlotte?",
    answer:
      "Absolutely. We repair all brands including Rain Bird, Hunter, and Toro. Common repairs include broken heads, failed valves, leaking pipes, and low-pressure zones.",
  },
  {
    question: "When should I winterize my sprinkler system in Charlotte?",
    answer:
      "We recommend scheduling irrigation winterization in Charlotte between October and mid-November, before the first hard freeze. Charlotte's average first freeze is around November 15.",
  },
  {
    question: "How much does a sprinkler system cost in Charlotte, NC?",
    answer:
      "We don't post prices — every system is sized and priced based on your specific yard, zones, and equipment. Contact us for a free on-site estimate.",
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
