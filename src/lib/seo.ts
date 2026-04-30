import type { Metadata } from "next";

const SITE_NAME = "LAPlandscaping";
const SITE_URL = "https://laplandscaping.com";
const PHONE = "(704) 555-0100"; // TODO: Replace with real number
const DEFAULT_OG_IMAGE = "/images/og-default.jpg";

export function buildMetadata({
  title,
  description,
  path = "",
  ogImage = DEFAULT_OG_IMAGE,
  noIndex = false,
}: {
  title: string;
  description: string;
  path?: string;
  ogImage?: string;
  noIndex?: boolean;
}): Metadata {
  const url = `${SITE_URL}${path}`;

  return {
    title,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true, googleBot: { index: true, follow: true } },
  };
}

export function cityHardscapeTitle(cityName: string): string {
  return `Hardscape Contractor ${cityName} NC | Paver Patios, Retaining Walls | LAPlandscaping`;
}

export function cityHardscapeDescription(cityName: string): string {
  return `LAPlandscaping is ${cityName}'s trusted hardscape contractor. Paver patios, retaining walls, outdoor kitchens & fire pits in ${cityName} NC. Call for a free quote: ${PHONE}`;
}

export function cityIrrigationTitle(cityName: string): string {
  return `Irrigation Contractor ${cityName} NC | Sprinkler Installation & Repair | LAPlandscaping`;
}

export function cityIrrigationDescription(cityName: string): string {
  return `Professional irrigation installation, repair & winterization in ${cityName} NC. LAPlandscaping serves all of Mecklenburg County. Free quote: ${PHONE}`;
}

export function serviceTitle(serviceName: string): string {
  return `${serviceName} Charlotte NC | Mecklenburg County | LAPlandscaping`;
}

export function serviceDescription(serviceName: string, description: string): string {
  return `${description} Serving Charlotte, Huntersville, Cornelius, Davidson & Matthews NC. Call ${PHONE} for a free quote.`;
}

export const SITE_CONFIG = {
  name: SITE_NAME,
  url: SITE_URL,
  phone: PHONE,
  phoneHref: "tel:7045550100",
  email: "info@laplandscaping.com",
  address: {
    street: "Charlotte",
    city: "Charlotte",
    state: "NC",
    zip: "28202",
    county: "Mecklenburg",
  },
  serviceAreas: ["Charlotte", "Huntersville", "Cornelius", "Davidson", "Matthews"],
  social: {
    facebook: "https://facebook.com/laplandscaping",
    instagram: "https://instagram.com/laplandscaping",
  },
};
