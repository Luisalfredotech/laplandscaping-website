import type { Metadata } from "next";
import { CityPageTemplate } from "@/components/city/CityPageTemplate";
import { cityMap } from "@/data/cities";
import { irrigationServices } from "@/data/services";
import { buildMetadata, cityIrrigationTitle, cityIrrigationDescription } from "@/lib/seo";

const city = cityMap["matthews"];

export const metadata: Metadata = buildMetadata({
  title: cityIrrigationTitle(city.name),
  description: cityIrrigationDescription(city.name),
  path: `/${city.irrigationSlug}`,
});

const faqs = [
  {
    question: "Do you install sprinkler systems in Matthews, NC?",
    answer:
      "Yes — LAPlandscaping installs complete irrigation systems for Matthews homeowners. We serve all Matthews neighborhoods and the surrounding southeast Mecklenburg County area.",
  },
  {
    question: "Can you repair an older irrigation system in Matthews?",
    answer:
      "Absolutely. We repair all brands and ages of irrigation systems in Matthews. Our technicians diagnose the root cause and fix it — no unnecessary upsells.",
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
