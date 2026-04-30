import type { Metadata } from "next";
import { CityHubTemplate } from "@/components/city/CityHubTemplate";
import { cityMap } from "@/data/cities";
import { buildMetadata } from "@/lib/seo";

const city = cityMap["matthews"];

export const metadata: Metadata = buildMetadata({
  title: "Hardscape & Irrigation Contractor Matthews NC | LAPlandscaping",
  description: "LAPlandscaping serves Matthews NC with paver patios, retaining walls, outdoor kitchens, and irrigation systems. Southeast Mecklenburg County's trusted contractor. Free estimate.",
  path: "/matthews-nc",
});

const faqs = [
  { question: "Do you serve all of Matthews, NC?", answer: `Yes — LAPlandscaping serves all Matthews neighborhoods including ${city.neighborhoods.join(", ")}.` },
  { question: "What are the most popular hardscape projects in Matthews?", answer: "Paver patios and retaining walls are the most requested projects in Matthews. Many homeowners also add outdoor kitchens and fire pits to create complete outdoor living spaces." },
  { question: "Can you handle large residential lots in Matthews?", answer: "Yes — we have experience with large residential lots throughout Matthews and southeast Mecklenburg County. We handle all phases from grading through final installation." },
];

export default function Page() {
  return <CityHubTemplate city={city} faqs={faqs} />;
}
