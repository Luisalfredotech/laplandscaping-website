import type { Metadata } from "next";
import { CityHubTemplate } from "@/components/city/CityHubTemplate";
import { cityMap } from "@/data/cities";
import { buildMetadata } from "@/lib/seo";

const city = cityMap["charlotte"];

export const metadata: Metadata = buildMetadata({
  title: "Hardscape & Irrigation Contractor Charlotte NC | LAPlandscaping",
  description: "LAPlandscaping is Charlotte's trusted hardscape and irrigation contractor. Paver patios, retaining walls, outdoor kitchens, and sprinkler systems. Free estimate.",
  path: "/charlotte-nc",
});

const faqs = [
  { question: "What services do you offer in Charlotte, NC?", answer: "LAPlandscaping offers paver patios, retaining walls, outdoor kitchens, paver driveways, fire pits, outdoor living spaces, irrigation installation, repair, winterization, and sod installation throughout Charlotte." },
  { question: "Do you serve all Charlotte neighborhoods?", answer: `Yes — we serve all Charlotte neighborhoods including ${city.neighborhoods.join(", ")}, and surrounding Mecklenburg County areas.` },
  { question: "Are you licensed to work in Charlotte, NC?", answer: "Yes. LAPlandscaping is fully licensed as a landscape contractor in North Carolina and carries all required permits and insurance for projects in Charlotte and Mecklenburg County." },
  { question: "How do I get a free estimate in Charlotte?", answer: "Fill out our free quote form on this page or call us directly. We schedule free on-site estimates typically within 2–3 business days." },
];

export default function Page() {
  return <CityHubTemplate city={city} faqs={faqs} />;
}
