import type { Metadata } from "next";
import { CityPageTemplate } from "@/components/city/CityPageTemplate";
import { cityMap } from "@/data/cities";
import { hardscapeServices } from "@/data/services";
import { buildMetadata, cityHardscapeTitle, cityHardscapeDescription } from "@/lib/seo";

const city = cityMap["huntersville"];

export const metadata: Metadata = buildMetadata({
  title: cityHardscapeTitle(city.name),
  description: cityHardscapeDescription(city.name),
  path: `/${city.hardscapeSlug}`,
});

const faqs = [
  {
    question: "What hardscape services do you offer in Huntersville, NC?",
    answer:
      "We offer paver patios, retaining walls, outdoor kitchens, paver driveways, fire pits, and complete outdoor living space design and installation throughout Huntersville.",
  },
  {
    question: "Do you serve Birkdale Village and other Huntersville neighborhoods?",
    answer: `Yes — we serve all Huntersville neighborhoods including ${city.neighborhoods.join(", ")}.`,
  },
  {
    question: "Can you build a paver patio near Lake Norman in Huntersville?",
    answer:
      "Absolutely. We have extensive experience building outdoor living spaces on Lake Norman waterfront properties in Huntersville, including patios, fire pits, and outdoor kitchens.",
  },
  {
    question: "Are you a local Huntersville hardscape contractor?",
    answer:
      "Yes — LAPlandscaping is based in Mecklenburg County and serves Huntersville as one of our primary service areas. We know the terrain, HOA requirements, and permit processes specific to the Huntersville area.",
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
