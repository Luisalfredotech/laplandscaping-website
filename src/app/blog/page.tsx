import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Blog | Hardscape & Irrigation Tips | LAPlandscaping Charlotte NC",
  description:
    "Expert hardscape and irrigation tips for Charlotte, Huntersville, Cornelius, Davidson & Matthews NC homeowners. From LAPlandscaping — Mecklenburg County's local contractor.",
  path: "/blog",
});

const blogPosts = [
  {
    slug: "best-pavers-for-charlotte-nc-climate",
    title: "Best Paver Materials for Charlotte NC's Climate",
    excerpt:
      "Charlotte's hot summers and occasional winter freezes make paver selection critical. Here's what holds up best in Mecklenburg County.",
    category: "Hardscape",
    date: "April 2026",
    city: "Charlotte",
  },
  {
    slug: "when-to-winterize-irrigation-charlotte",
    title: "When to Winterize Your Sprinkler System in Charlotte NC",
    excerpt:
      "Charlotte's first average freeze is November 15. Here's when to schedule your irrigation blow-out and what happens if you wait too long.",
    category: "Irrigation",
    date: "October 2025",
    city: "Charlotte",
  },
  {
    slug: "paver-patio-cost-huntersville-nc",
    title: "What Does a Paver Patio Cost in Huntersville NC? (2026 Guide)",
    excerpt:
      "We don't post prices online — every project is custom. But here's what factors drive the cost of paver patios in the Huntersville area.",
    category: "Hardscape",
    date: "March 2026",
    city: "Huntersville",
  },
  {
    slug: "retaining-wall-erosion-mecklenburg-county",
    title: "How to Stop Yard Erosion in Mecklenburg County with a Retaining Wall",
    excerpt:
      "Charlotte's clay-heavy soil makes slopes vulnerable to erosion. A well-built retaining wall is the most effective long-term solution.",
    category: "Hardscape",
    date: "February 2026",
    city: "Charlotte",
  },
  {
    slug: "outdoor-kitchen-huntersville-cornelius",
    title: "Outdoor Kitchen Ideas for Lake Norman Homes in Huntersville & Cornelius",
    excerpt:
      "Lake Norman homeowners are building some of the most spectacular outdoor kitchens in Mecklenburg County. Here's what's trending.",
    category: "Hardscape",
    date: "January 2026",
    city: "Huntersville",
  },
  {
    slug: "bermuda-vs-zoysia-sod-charlotte",
    title: "Bermuda vs Zoysia Sod: Which is Right for Your Charlotte NC Lawn?",
    excerpt:
      "Both grasses perform well in Charlotte, but they have different strengths. Here's how to choose based on your yard's sun, traffic, and maintenance preferences.",
    category: "Landscape",
    date: "May 2025",
    city: "Charlotte",
  },
];

export default function BlogPage() {
  return (
    <>
      <section className="py-12 bg-green-800 text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-3">Hardscape & Irrigation Tips</h1>
          <p className="text-green-200 max-w-xl mx-auto">
            Expert advice for Mecklenburg County homeowners from LAPlandscaping.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="space-y-8">
            {blogPosts.map((post) => (
              <article
                key={post.slug}
                className="border-b border-gray-100 pb-8 last:border-0"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-semibold bg-green-100 text-green-800 px-2 py-1 rounded uppercase">
                    {post.category}
                  </span>
                  <span className="text-xs text-gray-400">{post.date}</span>
                  <span className="text-xs text-gray-400">· {post.city}, NC</span>
                </div>
                <h2 className="text-xl font-bold text-gray-900 mb-2 hover:text-green-700 transition-colors">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p className="text-gray-500 leading-relaxed mb-3">{post.excerpt}</p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-green-700 font-medium text-sm hover:text-green-800"
                >
                  Read More →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
