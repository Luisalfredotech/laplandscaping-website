import type { Metadata } from "next";
import { CityHubTemplate } from "@/components/city/CityHubTemplate";
import { cityMap } from "@/data/cities";
import { buildMetadata } from "@/lib/seo";

const city = cityMap["huntersville"];

export const metadata: Metadata = buildMetadata({
  title: "Hardscape & Irrigation Contractor Huntersville NC | LAPlandscaping",
  description: "LAPlandscaping serves Huntersville NC with paver patios, retaining walls, outdoor kitchens, and irrigation systems. Lake Norman's trusted outdoor contractor. Free estimate.",
  path: "/huntersville-nc",
});

const faqs = [
  { question: "Do you serve all of Huntersville, NC?", answer: `Yes — LAPlandscaping serves all of Huntersville including ${city.neighborhoods.join(", ")}.` },
  { question: "Can you build on Lake Norman waterfront properties in Huntersville?", answer: "Absolutely. We have extensive experience building outdoor living spaces, patios, and fire pits on Lake Norman waterfront properties throughout Huntersville." },
  { question: "Do you handle HOA approvals in Huntersville neighborhoods?", answer: "Yes — we're familiar with HOA requirements in Birkdale, Skybrook, Northstone, and other Huntersville communities. We advise on compliant designs before we build." },
  { question: "How quickly can you schedule an estimate in Huntersville?", answer: "We typically schedule free on-site estimates within 2–3 business days throughout Huntersville and the Lake Norman area." },
];

export default function Page() {
  return <CityHubTemplate city={city} faqs={faqs} />;
}
