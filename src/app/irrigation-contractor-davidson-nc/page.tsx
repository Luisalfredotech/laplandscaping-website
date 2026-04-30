import type { Metadata } from "next";
import { CityPageTemplate } from "@/components/city/CityPageTemplate";
import { cityMap } from "@/data/cities";
import { irrigationServices } from "@/data/services";
import { buildMetadata, cityIrrigationTitle, cityIrrigationDescription } from "@/lib/seo";

const city = cityMap["davidson"];

export const metadata: Metadata = buildMetadata({
  title: cityIrrigationTitle(city.name),
  description: cityIrrigationDescription(city.name),
  path: `/${city.irrigationSlug}`,
});

const faqs = [
  {
    question: "Do you install irrigation systems in Davidson, NC?",
    answer:
      "Yes — we install and service irrigation systems throughout Davidson and the Lake Norman area. We handle residential properties of all sizes.",
  },
  {
    question: "Do you service irrigation systems in the River Run neighborhood in Davidson?",
    answer:
      "Yes, River Run and Davidson Landing are both well within our service area. We install new systems and repair existing ones in these and all Davidson neighborhoods.",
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
