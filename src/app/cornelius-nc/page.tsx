import type { Metadata } from "next";
import { CityHubTemplate } from "@/components/city/CityHubTemplate";
import { cityMap } from "@/data/cities";
import { buildMetadata } from "@/lib/seo";

const city = cityMap["cornelius"];

export const metadata: Metadata = buildMetadata({
  title: "Hardscape & Irrigation Contractor Cornelius NC | LAPlandscaping",
  description: "LAPlandscaping serves Cornelius NC with paver patios, outdoor kitchens, retaining walls, and irrigation systems. Lake Norman area outdoor contractor. Free estimate.",
  path: "/cornelius-nc",
});

const faqs = [
  { question: "Do you serve all of Cornelius, NC?", answer: `Yes — LAPlandscaping serves all Cornelius neighborhoods including ${city.neighborhoods.join(", ")}.` },
  { question: "Can you build outdoor living spaces on Lake Norman in Cornelius?", answer: "Yes — we specialize in waterfront outdoor living spaces in Cornelius and have built patios, fire pits, and outdoor kitchens on Lake Norman properties throughout the area." },
  { question: "Do you handle HOA approvals in The Peninsula or Antiquity?", answer: "Yes — we're familiar with HOA requirements in Cornelius communities. We advise on compliant materials and designs before starting any project." },
];

export default function Page() {
  return <CityHubTemplate city={city} faqs={faqs} />;
}
