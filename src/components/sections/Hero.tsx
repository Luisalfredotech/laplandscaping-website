import Link from "next/link";
import { Phone, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/lib/seo";

interface HeroProps {
  heading: string;
  subheading: string;
  ctaText?: string;
  ctaHref?: string;
  backgroundImage?: string;
  badge?: string;
}

export function Hero({
  heading,
  subheading,
  ctaText = "Get Free Quote",
  ctaHref = "/contact",
  backgroundImage = "/images/hero-bg.jpg",
  badge,
}: HeroProps) {
  return (
    <section
      className="relative min-h-[560px] md:min-h-[640px] flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.45) 60%, rgba(0,0,0,0.2) 100%), url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-2xl">
          {badge && (
            <span className="inline-block bg-green-600 text-white text-sm font-semibold px-3 py-1 rounded-full mb-4">
              {badge}
            </span>
          )}

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-4">
            {heading}
          </h1>

          <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed">
            {subheading}
          </p>

          {/* Social proof bar */}
          <div className="flex items-center gap-2 mb-8">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <span className="text-white font-semibold">5.0</span>
            <span className="text-gray-300 text-sm">· 100+ Google Reviews · Licensed &amp; Insured</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link href={ctaHref}>
              <Button
                size="lg"
                className="bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-4 text-lg shadow-lg"
              >
                {ctaText}
              </Button>
            </Link>
            <a href={SITE_CONFIG.phoneHref}>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-gray-900 font-bold px-8 py-4 text-lg"
              >
                <Phone className="h-5 w-5 mr-2" />
                {SITE_CONFIG.phone}
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
