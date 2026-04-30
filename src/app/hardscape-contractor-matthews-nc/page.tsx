import type { Metadata } from "next";
import { CityPageTemplate } from "@/components/city/CityPageTemplate";
import { cityMap } from "@/data/cities";
import { hardscapeServices } from "@/data/services";
import { buildMetadata, cityHardscapeTitle, cityHardscapeDescription } from "@/lib/seo";

const city = cityMap["matthews"];

export const metadata: Metadata = buildMetadata({
  title: cityHardscapeTitle(city.name),
  description: cityHardscapeDescription(city.name),
  path: `/${city.hardscapeSlug}`,
});

const faqs = [
  {
    question: "Do you offer hardscape services in Matthews, NC?",
    answer:
      "Yes — LAPlandscaping serves Matthews including Sardis Forest, Calloway Creek, and neighborhoods along the Weddington Road corridor.",
  },
  {
    question: "What's the most popular hardscape project in Matthews?",
    answer:
      "Paver patios and retaining walls are the most requested projects in Matthews. Many homeowners also add outdoor kitchens and fire pits to create complete outdoor living spaces.",
  },
  {
    question: "Can you handle hardscape projects for large lots in Matthews?",
    answer:
      "Yes — we have experience with large residential lots throughout Matthews and southeast Mecklenburg County. We handle all phases from grading and excavation through final installation.",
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
