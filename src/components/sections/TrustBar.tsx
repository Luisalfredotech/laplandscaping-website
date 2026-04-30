import { Shield, Award, Clock, ThumbsUp } from "lucide-react";

const items = [
  {
    icon: Shield,
    title: "Licensed & Insured",
    description: "Fully licensed in North Carolina. Comprehensive liability coverage.",
  },
  {
    icon: Award,
    title: "10+ Years Experience",
    description: "Serving Mecklenburg County homeowners since 2013.",
  },
  {
    icon: Clock,
    title: "On-Time Completion",
    description: "We finish every project on schedule and on budget.",
  },
  {
    icon: ThumbsUp,
    title: "Satisfaction Guaranteed",
    description: "We don't consider a job done until you're 100% happy.",
  },
];

export function TrustBar() {
  return (
    <section className="py-12 bg-green-800 text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {items.map((item) => (
            <div key={item.title} className="flex flex-col items-center text-center">
              <item.icon className="h-8 w-8 text-green-300 mb-3" />
              <h3 className="font-bold text-base mb-1">{item.title}</h3>
              <p className="text-green-200 text-sm leading-snug">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
