import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface Review {
  name: string;
  location: string;
  rating: number;
  text: string;
  date?: string;
}

const defaultReviews: Review[] = [
  {
    name: "Michael T.",
    location: "Huntersville, NC",
    rating: 5,
    text: "LAPlandscaping transformed our backyard completely. The paver patio and retaining wall they built exceeded our expectations. Professional crew, clean work site, and done ahead of schedule.",
    date: "March 2025",
  },
  {
    name: "Sarah K.",
    location: "Cornelius, NC",
    rating: 5,
    text: "Best decision we made for our home. They installed a full irrigation system and paver driveway. Our lawn has never looked better and the driveway adds so much curb appeal.",
    date: "February 2025",
  },
  {
    name: "David R.",
    location: "Charlotte, NC",
    rating: 5,
    text: "Used LAPlandscaping for a complete outdoor living space — patio, outdoor kitchen, fire pit, and lighting. The result is incredible. Neighbors stop to ask who did the work.",
    date: "January 2025",
  },
  {
    name: "Jennifer M.",
    location: "Davidson, NC",
    rating: 5,
    text: "Called them for irrigation repair and was impressed by how quickly they diagnosed the issue. Fixed same day, fair price, and they checked the whole system while there. Will use again.",
    date: "December 2024",
  },
  {
    name: "Robert L.",
    location: "Matthews, NC",
    rating: 5,
    text: "Had a serious erosion problem on our slope. LAPlandscaping built a beautiful natural stone retaining wall that completely solved it. Looks like it was always part of the property.",
    date: "November 2024",
  },
  {
    name: "Amanda C.",
    location: "Huntersville, NC",
    rating: 5,
    text: "From the free estimate to the final walkthrough, the entire experience was professional. They installed Bermuda sod over a newly graded yard and it looks like a golf course.",
    date: "October 2024",
  },
];

interface ReviewsWidgetProps {
  reviews?: Review[];
  heading?: string;
  subheading?: string;
}

export function ReviewsWidget({
  reviews = defaultReviews,
  heading = "What Our Customers Say",
  subheading = "100+ five-star reviews across Charlotte, Huntersville, Cornelius, Davidson & Matthews",
}: ReviewsWidgetProps) {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-2 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-6 w-6 text-yellow-400 fill-yellow-400" />
            ))}
            <span className="text-2xl font-bold text-gray-900 ml-1">5.0</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">{heading}</h2>
          <p className="text-gray-500">{subheading}</p>
        </div>

        {/* Review cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <Card key={i} className="relative overflow-hidden">
              <CardContent className="p-6">
                <Quote className="h-8 w-8 text-green-200 absolute top-4 right-4" />
                <div className="flex mb-3">
                  {[...Array(review.rating)].map((_, j) => (
                    <Star key={j} className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{review.name}</p>
                    <p className="text-xs text-gray-400">{review.location}</p>
                  </div>
                  {review.date && (
                    <p className="text-xs text-gray-400">{review.date}</p>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
