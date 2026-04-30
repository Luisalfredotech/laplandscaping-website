import type { Metadata } from "next";
import { CityHubTemplate } from "@/components/city/CityHubTemplate";
import { cityMap } from "@/data/cities";
import { buildMetadata } from "@/lib/seo";

const city = cityMap["davidson"];

export const metadata: Metadata = buildMetadata({
  title: "Hardscape & Irrigation Contractor Davidson NC | LAPlandscaping",
  description: "LAPlandscaping serves Davidson NC with paver patios, retaining walls, outdoor kitchens, and irrigation systems. Trusted local contractor near Lake Norman. Free estimate.",
  path: "/davidson-nc",
});

const faqs = [
  { question: "Do you serve all of Davidson, NC?", answer: `Yes — LAPlandscaping serves all Davidson neighborhoods including ${city.neighborhoods.join(", ")}.` },
  { question: "Can you build a patio that fits Davidson's historic character?", answer: "Absolutely. We work with natural stone, brick, and traditional paver styles that complement Davidson's historic aesthetic while creating durable modern outdoor spaces." },
  { question: "Do you need permits for hardscape in Davidson, NC?", answer: "Smaller patios typically don't require permits in Davidson, but structures like outdoor kitchens, pergolas, and retaining walls over a certain height may. We handle all permit questions before starting." },
];

export default function Page() {
  return <CityHubTemplate city={city} faqs={faqs} />;
}
