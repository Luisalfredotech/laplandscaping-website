import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { LeadForm } from "@/components/sections/LeadForm";
import { buildMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact LAPlandscaping | Free Quote — Charlotte, Huntersville, Cornelius, Davidson, Matthews NC",
  description:
    "Request a free hardscape or irrigation estimate from LAPlandscaping. Serving Charlotte, Huntersville, Cornelius, Davidson & Matthews NC. Call (704) 555-0100 or fill out our form.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <section className="py-12 bg-green-800 text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-3">Get Your Free Quote</h1>
          <p className="text-green-200 text-lg max-w-xl mx-auto">
            No prices online — every project is custom. Fill out the form below and
            we&apos;ll be in touch within 24 hours.
          </p>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Contact info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Contact Information
                </h2>
                <ul className="space-y-5">
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                      <Phone className="h-5 w-5 text-green-700" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Phone</p>
                      <a
                        href={SITE_CONFIG.phoneHref}
                        className="text-green-700 hover:text-green-800 text-lg font-medium"
                      >
                        {SITE_CONFIG.phone}
                      </a>
                      <p className="text-gray-500 text-sm">Click to call</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                      <Mail className="h-5 w-5 text-green-700" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Email</p>
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="text-green-700 hover:text-green-800"
                      >
                        {SITE_CONFIG.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                      <MapPin className="h-5 w-5 text-green-700" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Service Area</p>
                      <p className="text-gray-600">
                        Charlotte, Huntersville, Cornelius,
                        <br />
                        Davidson & Matthews, NC
                        <br />
                        <span className="text-sm text-gray-400">Mecklenburg County</span>
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                      <Clock className="h-5 w-5 text-green-700" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Hours</p>
                      <p className="text-gray-600">
                        Mon–Fri: 7:00 AM – 6:00 PM
                        <br />
                        Sat: 8:00 AM – 2:00 PM
                        <br />
                        Sun: Closed
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-xl p-5">
                <h3 className="font-bold text-green-900 mb-2">What to Expect</h3>
                <ol className="space-y-2 text-sm text-green-800">
                  <li>1. Submit the form or call us</li>
                  <li>2. We&apos;ll respond within 24 hours</li>
                  <li>3. Schedule a free on-site estimate</li>
                  <li>4. Receive a custom project proposal</li>
                  <li>5. We begin on your approved timeline</li>
                </ol>
              </div>
            </div>

            {/* Lead form */}
            <LeadForm
              heading="Request a Free Estimate"
              subheading="No obligation. No prices shown. Every project is custom-quoted after our free on-site visit."
            />
          </div>
        </div>
      </section>
    </>
  );
}
