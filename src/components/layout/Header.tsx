"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import {
  Phone, Menu, X, ChevronDown,
  Layers, Building2, ChefHat, Milestone, Flame, TreePine,
  Droplets, Wrench, Snowflake, Leaf,
  MapPin,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/seo";
import { cities } from "@/data/cities";

const navServices = [
  { name: "Paver Patios", href: "/services/paver-patios", Icon: Layers },
  { name: "Retaining Walls", href: "/services/retaining-walls", Icon: Building2 },
  { name: "Outdoor Kitchens", href: "/services/outdoor-kitchens", Icon: ChefHat },
  { name: "Paver Driveways", href: "/services/paver-driveways", Icon: Milestone },
  { name: "Fire Pits & Fireplaces", href: "/services/fire-pits", Icon: Flame },
  { name: "Outdoor Living Spaces", href: "/services/outdoor-living-spaces", Icon: TreePine },
  { name: "Irrigation Installation", href: "/services/irrigation-installation", Icon: Droplets },
  { name: "Irrigation Repair", href: "/services/irrigation-repair", Icon: Wrench },
  { name: "Irrigation Winterization", href: "/services/irrigation-winterization", Icon: Snowflake },
  { name: "Sod Installation", href: "/services/sod-installation", Icon: Leaf },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-[0_2px_20px_rgba(0,0,0,0.1)]" : "shadow-[0_1px_0_rgba(0,0,0,0.07)]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex h-[70px] items-center justify-between gap-8">

          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0">
            <Image
              src="https://img1.wsimg.com/isteam/ip/67213b4b-b5d6-4333-b970-e525af76b547/LAP_logo_3-680be82.png"
              alt="LAPlandscaping — Hardscape & Irrigation Contractor Charlotte NC"
              width={160}
              height={52}
              priority
              className="h-[44px] w-auto object-contain"
              unoptimized
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-0.5 text-sm font-medium text-[#374151]">
            <Link href="/" className="px-3.5 py-2 rounded-lg hover:bg-gray-50 hover:text-[#1a4d2e] transition-colors">
              Home
            </Link>

            {/* Services */}
            <div className="relative group">
              <button className="flex items-center gap-1 px-3.5 py-2 rounded-lg hover:bg-gray-50 hover:text-[#1a4d2e] transition-colors">
                Services
                <ChevronDown className="h-3.5 w-3.5 opacity-50 group-hover:opacity-100 group-hover:rotate-180 transition-all duration-200" />
              </button>
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-white border border-gray-100 rounded-2xl shadow-[0_8px_40px_rgba(0,0,0,0.12)] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 -translate-y-1 group-hover:translate-y-0 z-50">
                <div className="p-2">
                  {navServices.map(({ name, href, Icon }) => (
                    <Link
                      key={href}
                      href={href}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#f0f7f3] text-[#374151] hover:text-[#1a4d2e] transition-colors"
                    >
                      <Icon className="h-4 w-4 text-[#1a4d2e] shrink-0" />
                      <span className="text-sm">{name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Service Areas */}
            <div className="relative group">
              <button className="flex items-center gap-1 px-3.5 py-2 rounded-lg hover:bg-gray-50 hover:text-[#1a4d2e] transition-colors">
                Service Areas
                <ChevronDown className="h-3.5 w-3.5 opacity-50 group-hover:opacity-100 group-hover:rotate-180 transition-all duration-200" />
              </button>
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-52 bg-white border border-gray-100 rounded-2xl shadow-[0_8px_40px_rgba(0,0,0,0.12)] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 -translate-y-1 group-hover:translate-y-0 z-50">
                <div className="p-2">
                  {cities.map((city) => (
                    <Link
                      key={city.slug}
                      href={`/${city.slug}-nc`}
                      className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-[#f0f7f3] text-[#374151] hover:text-[#1a4d2e] transition-colors"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#1a4d2e] shrink-0" />
                      <span className="text-sm">{city.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link href="/gallery" className="px-3.5 py-2 rounded-lg hover:bg-gray-50 hover:text-[#1a4d2e] transition-colors">Gallery</Link>
            <Link href="/reviews" className="px-3.5 py-2 rounded-lg hover:bg-gray-50 hover:text-[#1a4d2e] transition-colors">Reviews</Link>
            <Link href="/about" className="px-3.5 py-2 rounded-lg hover:bg-gray-50 hover:text-[#1a4d2e] transition-colors">About</Link>
            <Link href="/contact" className="px-3.5 py-2 rounded-lg hover:bg-gray-50 hover:text-[#1a4d2e] transition-colors">Contact</Link>
          </nav>

          {/* Right CTAs */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a
              href={SITE_CONFIG.phoneHref}
              className="flex items-center gap-1.5 text-sm font-medium text-[#374151] hover:text-[#1a4d2e] transition-colors"
            >
              <Phone className="h-4 w-4" />
              {SITE_CONFIG.phone}
            </a>
            <Link
              href="/contact"
              className="bg-[#d4a017] hover:bg-[#b8891a] text-white text-sm font-semibold px-5 py-2.5 rounded-lg shadow-[0_2px_8px_rgba(212,160,23,0.35)] hover:shadow-[0_4px_16px_rgba(212,160,23,0.45)] transition-all duration-200"
            >
              Free Quote
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-gray-50 text-[#374151]"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white px-6 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
          <Link href="/" className="block px-3 py-2 rounded-lg text-[#374151] font-medium hover:bg-gray-50" onClick={() => setMobileOpen(false)}>Home</Link>
          <div className="pt-2">
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 px-3 mb-1">Services</p>
            {navServices.map(({ name, href, Icon }) => (
              <Link key={href} href={href} className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-[#374151] text-sm hover:bg-[#f0f7f3] hover:text-[#1a4d2e]" onClick={() => setMobileOpen(false)}>
                <Icon className="h-4 w-4 text-[#1a4d2e]" />{name}
              </Link>
            ))}
          </div>
          <div className="pt-2">
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 px-3 mb-1">Service Areas</p>
            {cities.map((city) => (
              <Link key={city.slug} href={`/${city.slug}-nc`} className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-[#374151] text-sm hover:bg-[#f0f7f3] hover:text-[#1a4d2e]" onClick={() => setMobileOpen(false)}>
                <MapPin className="h-4 w-4 text-[#1a4d2e]" />{city.name}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-1 pt-3 border-t border-gray-100">
            {[["Gallery", "/gallery"], ["Reviews", "/reviews"], ["About", "/about"], ["Contact", "/contact"]].map(([label, href]) => (
              <Link key={href} href={href} className="px-3 py-2 rounded-lg text-[#374151] font-medium hover:bg-gray-50" onClick={() => setMobileOpen(false)}>{label}</Link>
            ))}
          </div>
          <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
            <a href={SITE_CONFIG.phoneHref} className="flex items-center justify-center gap-2 py-2.5 rounded-lg border border-gray-200 text-sm font-medium text-[#374151]">
              <Phone className="h-4 w-4" /> {SITE_CONFIG.phone}
            </a>
            <Link href="/contact" className="block text-center bg-[#d4a017] text-white font-semibold py-2.5 rounded-lg" onClick={() => setMobileOpen(false)}>
              Get Free Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
