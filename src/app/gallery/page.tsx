import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Project Gallery | Hardscape & Irrigation Work | LAPlandscaping Charlotte NC",
  description:
    "Browse LAPlandscaping's project gallery. Paver patios, retaining walls, outdoor kitchens, and irrigation systems across Charlotte, Huntersville, Cornelius, Davidson & Matthews NC.",
  path: "/gallery",
});

const projects = [
  {
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800",
    service: "Paver Patio",
    city: "Charlotte",
    label: "Travertine Paver Patio — SouthPark, Charlotte NC",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
    service: "Outdoor Kitchen",
    city: "Huntersville",
    label: "Custom Outdoor Kitchen — Birkdale, Huntersville NC",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1598977123118-4e30ba3e9c52?w=800",
    service: "Fire Pit",
    city: "Cornelius",
    label: "Stone Fire Pit & Seating Wall — The Peninsula, Cornelius NC",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800",
    service: "Paver Driveway",
    city: "Davidson",
    label: "Brick Paver Driveway — River Run, Davidson NC",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800",
    service: "Retaining Wall",
    city: "Matthews",
    label: "Natural Stone Retaining Wall — Sardis Forest, Matthews NC",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
    service: "Outdoor Living",
    city: "Charlotte",
    label: "Complete Outdoor Living Space — Myers Park, Charlotte NC",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800",
    service: "Irrigation System",
    city: "Huntersville",
    label: "Full Sprinkler System Install — Skybrook, Huntersville NC",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1523301343968-6a6ebf63c672?w=800",
    service: "Paver Patio",
    city: "Cornelius",
    label: "Bluestone Paver Patio — Antiquity, Cornelius NC",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800",
    service: "Retaining Wall",
    city: "Davidson",
    label: "Block Retaining Wall — Davidson Landing, Davidson NC",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
    service: "Outdoor Kitchen",
    city: "Matthews",
    label: "Outdoor Kitchen & Bar — Calloway Creek, Matthews NC",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1598977123118-4e30ba3e9c52?w=800",
    service: "Fire Pit",
    city: "Charlotte",
    label: "Gas Fire Pit — Ballantyne, Charlotte NC",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800",
    service: "Sod Installation",
    city: "Huntersville",
    label: "Bermuda Sod Installation — Cedarfield, Huntersville NC",
    tall: false,
  },
];

const categoryColors: Record<string, string> = {
  "Paver Patio": "#1a4d2e",
  "Outdoor Kitchen": "#2d6a4f",
  "Fire Pit": "#d4a017",
  "Paver Driveway": "#1a4d2e",
  "Retaining Wall": "#2d6a4f",
  "Outdoor Living": "#1a4d2e",
  "Irrigation System": "#2d6a4f",
  "Sod Installation": "#3a8a63",
};

export default function GalleryPage() {
  return (
    <>
      {/* Page header */}
      <section className="py-20 text-white" style={{ background: "linear-gradient(135deg, #1a4d2e 0%, #153d25 100%)" }}>
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-[#d4a017] text-xs font-bold uppercase tracking-[0.2em] mb-4">Our Work</p>
          <h1 className="font-serif font-bold text-white tracking-tight mb-4" style={{ fontSize: "clamp(2.2rem, 5vw, 3.5rem)" }}>
            Project Gallery
          </h1>
          <p className="text-white/65 text-lg max-w-xl mx-auto">
            Hardscape and irrigation projects across Charlotte, Huntersville, Cornelius, Davidson &amp; Matthews, NC.
          </p>
        </div>
      </section>

      {/* Masonry grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {projects.map((project, i) => (
              <div
                key={i}
                className="group relative break-inside-avoid rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-[0_12px_40px_rgba(0,0,0,0.15)] transition-all duration-300"
              >
                <div className={`relative w-full ${project.tall ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
                  <Image
                    src={project.src}
                    alt={project.label}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    unoptimized
                  />
                  {/* Dark overlay on hover */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
                </div>
                {/* Label */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/75 to-transparent translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <span
                    className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full mb-2 text-white"
                    style={{ backgroundColor: categoryColors[project.service] ?? "#1a4d2e" }}
                  >
                    {project.service}
                  </span>
                  <p className="text-white text-sm font-medium leading-snug">{project.label}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-gray-400 text-sm mt-14">
            More projects added regularly. Follow us on{" "}
            <a href={SITE_CONFIG.social.instagram} className="underline hover:text-[#1a4d2e] transition-colors" target="_blank" rel="noopener noreferrer">
              Instagram
            </a>{" "}
            for the latest work.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center" style={{ backgroundColor: "#1a4d2e" }}>
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="font-serif font-bold text-white tracking-tight mb-4" style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)" }}>
            Want results like these for your property?
          </h2>
          <p className="text-white/65 mb-8 text-lg">Get a free on-site estimate from Mecklenburg County&apos;s trusted hardscape and irrigation team.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white font-semibold px-10 py-4 rounded-lg hover:bg-gray-50 transition-all duration-200"
              style={{ color: "#1a4d2e" }}
            >
              Get Free Quote <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center justify-center gap-2 border-2 border-white/35 text-white font-semibold px-10 py-4 rounded-lg hover:border-white/65 hover:bg-white/10 transition-all duration-200"
            >
              <Phone className="h-4 w-4" /> {SITE_CONFIG.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
