import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/service/ServicePageTemplate";
import { serviceMap } from "@/data/services";
import { buildMetadata, serviceTitle, serviceDescription } from "@/lib/seo";

const service = serviceMap["irrigation-winterization"];

export const metadata: Metadata = buildMetadata({
  title: serviceTitle(service.name),
  description: serviceDescription(service.name, service.shortDescription),
  path: `/services/${service.slug}`,
});

export default function Page() {
  return <ServicePageTemplate service={service} />;
}
