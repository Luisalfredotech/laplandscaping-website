import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/lib/seo";
import { cities } from "@/data/cities";
import { services } from "@/data/services";

const hardscapeServices = services.filter((s) => s.category === "hardscape");
const irrigationServices = services.filter((s) => s.category === "irrigation");

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ backgroundColor: "#1a4d2e" }} className="text-white">

      {/* Top CTA band */}
      <div style={{ backgroundColor: "#153d25" }} className="border-b border-white/10">
        <div className="container mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-white/60 text-sm font-medium uppercase tracking-widest mb-1">
              Ready to start your project?
            </p>
            <p className="text-2xl font-bold text-white">
              Call us for a free on-site estimate — no obligation.
            </p>
          </div>
          <a
            href={SITE_CONFIG.phoneHref}
            className="flex items-center gap-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl px-7 py-4 transition-all duration-200 group shrink-0"
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: "#d4a017" }}>
              <Phone className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-white/60 text-xs font-medium">Click to call</p>
              <p className="text-white text-xl font-bold tracking-tight">{SITE_CONFIG.phone}</p>
            </div>
          </a>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="container mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="space-y-5">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-white font-bold text-xl tracking-tight leading-none font-serif">
                LAP<span className="font-normal">landscaping</span>
              </span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed">
              Mecklenburg County&apos;s trusted hardscape and irrigation contractor.
              Serving Charlotte, Huntersville, Cornelius, Davidson &amp; Matthews NC since 2013.
            </p>
            <div className="flex flex-col gap-2 text-sm text-white/60">
              <a href={`mailto:${SITE_CONFIG.email}`} className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail className="h-3.5 w-3.5" /> {SITE_CONFIG.email}
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="h-3.5 w-3.5 mt-0.5 shrink-0" />
                <span>Charlotte, NC · Mecklenburg County</span>
              </div>
            </div>
          </div>

          {/* Hardscape services */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-widest">
              Hardscape
            </h3>
            <ul className="space-y-2.5">
              {hardscapeServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-white/60 hover:text-white text-sm transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#d4a017] opacity-0 group-hover:opacity-100 transition-opacity" />
                    {service.name}
                  </Link>
                </li>
              ))}
              {services.filter(s => s.category === "landscape").map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-white/60 hover:text-white text-sm transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#d4a017] opacity-0 group-hover:opacity-100 transition-opacity" />
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="text-white font-semibold text-sm mt-6 mb-4 uppercase tracking-widest">
              Irrigation
            </h3>
            <ul className="space-y-2.5">
              {irrigationServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-white/60 hover:text-white text-sm transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#d4a017] opacity-0 group-hover:opacity-100 transition-opacity" />
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service areas */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-widest">
              Service Areas
            </h3>
            <ul className="space-y-3">
              {cities.map((city) => (
                <li key={city.slug}>
                  <p className="text-white text-sm font-medium mb-1">{city.name}, NC</p>
                  <div className="flex gap-3 text-xs">
                    <Link href={`/${city.slug}-nc`} className="text-white/50 hover:text-[#d4a017] transition-colors">
                      All Services
                    </Link>
                    <span className="text-white/20">·</span>
                    <Link href={`/${city.hardscapeSlug}`} className="text-white/50 hover:text-[#d4a017] transition-colors">
                      Hardscape
                    </Link>
                    <span className="text-white/20">·</span>
                    <Link href={`/${city.irrigationSlug}`} className="text-white/50 hover:text-[#d4a017] transition-colors">
                      Irrigation
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours + quick links */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-widest">
              Business Hours
            </h3>
            <ul className="space-y-2 text-sm text-white/60 mb-8">
              <li className="flex justify-between">
                <span>Monday – Friday</span>
                <span className="text-white/80">7am – 6pm</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday</span>
                <span className="text-white/80">8am – 2pm</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span>Closed</span>
              </li>
            </ul>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-widest">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Gallery", href: "/gallery" },
                { label: "Reviews", href: "/reviews" },
                { label: "About Us", href: "/about" },
                { label: "FAQ", href: "/faq" },
                { label: "Blog", href: "/blog" },
                { label: "Get Free Quote", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-white/40 text-xs">
            © {currentYear} LAPlandscaping. All rights reserved. Licensed contractor — Mecklenburg County, NC.
          </p>
          <div className="flex items-center gap-5 text-xs text-white/40">
            <Link href="/privacy-policy" className="hover:text-white/70 transition-colors">Privacy Policy</Link>
            <Link href="/sitemap.xml" className="hover:text-white/70 transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
