export interface Service {
  name: string;
  slug: string;
  shortDescription: string;
  longDescription: string;
  icon: string;
  category: "hardscape" | "irrigation" | "landscape";
  keywords: string[];
  benefits: string[];
  faqs: { question: string; answer: string }[];
}

export const services: Service[] = [
  {
    name: "Paver Patios",
    slug: "paver-patios",
    shortDescription:
      "Custom paver patio design and installation for Charlotte area homes.",
    longDescription:
      "Transform your backyard into a stunning outdoor living space with a custom paver patio by LAPlandscaping. We install natural stone, concrete pavers, and brick pavers for patios, pool decks, and outdoor dining areas across Mecklenburg County.",
    icon: "Layers",
    category: "hardscape",
    keywords: [
      "paver patio Charlotte NC",
      "patio contractor Charlotte NC",
      "backyard patio installation",
      "paver installation Charlotte",
    ],
    benefits: [
      "Increases home resale value",
      "Low maintenance compared to wood decking",
      "Durable in Charlotte's climate",
      "Fully customizable patterns and colors",
    ],
    faqs: [
      {
        question: "How long does a paver patio installation take?",
        answer:
          "Most paver patio projects in Charlotte NC take 3–7 days depending on size and complexity. We handle all excavation, base preparation, and final installation.",
      },
      {
        question: "What types of pavers do you install?",
        answer:
          "We install concrete pavers, natural stone (travertine, bluestone, flagstone), and brick pavers. We recommend Unilock and EP Henry products for durability in the Carolinas' climate.",
      },
    ],
  },
  {
    name: "Retaining Walls",
    slug: "retaining-walls",
    shortDescription:
      "Professional retaining wall construction to control erosion and add usable yard space.",
    longDescription:
      "LAPlandscaping builds retaining walls using natural stone, block, and timber to solve drainage problems, prevent erosion, and create beautiful terraced landscapes across Charlotte, Huntersville, Cornelius, Davidson, and Matthews NC.",
    icon: "Building2",
    category: "hardscape",
    keywords: [
      "retaining wall Charlotte NC",
      "retaining wall contractor Huntersville NC",
      "erosion control Charlotte NC",
      "block wall installation NC",
    ],
    benefits: [
      "Prevents costly soil erosion",
      "Creates usable flat yard space on slopes",
      "Adds structural beauty to your landscape",
      "Increases property value",
    ],
    faqs: [
      {
        question: "Do I need a permit for a retaining wall in Mecklenburg County?",
        answer:
          "In Mecklenburg County NC, retaining walls over 4 feet tall typically require a building permit. LAPlandscaping handles all permit applications as part of our service.",
      },
      {
        question: "What materials do you use for retaining walls?",
        answer:
          "We build with natural fieldstone, segmental concrete block (Allan Block, Versa-Lok), boulders, and timber. The best material depends on your soil conditions, height requirements, and aesthetic goals.",
      },
    ],
  },
  {
    name: "Outdoor Kitchens",
    slug: "outdoor-kitchens",
    shortDescription:
      "Custom outdoor kitchen design and build for Charlotte area homeowners.",
    longDescription:
      "Extend your living space outdoors with a fully equipped custom outdoor kitchen. LAPlandscaping designs and builds outdoor kitchens with built-in grills, countertops, refrigerators, sinks, and covered pergolas throughout Mecklenburg County.",
    icon: "ChefHat",
    category: "hardscape",
    keywords: [
      "outdoor kitchen Charlotte NC",
      "outdoor kitchen contractor Huntersville NC",
      "built-in grill installation Charlotte",
      "outdoor cooking area NC",
    ],
    benefits: [
      "Dramatically increases home entertainment value",
      "ROI among the highest of any outdoor project",
      "Custom designed to match your home's style",
      "Weather-resistant materials built for NC climate",
    ],
    faqs: [
      {
        question: "How much does an outdoor kitchen cost in Charlotte NC?",
        answer:
          "Contact us for a free quote — we never display prices online because every project is custom. Our outdoor kitchens are fully tailored to your space, style, and needs.",
      },
      {
        question: "Can you integrate a gas line into an outdoor kitchen?",
        answer:
          "Yes, we coordinate with licensed plumbers for gas line installation to built-in grills and burners as part of our full outdoor kitchen build service.",
      },
    ],
  },
  {
    name: "Paver Driveways",
    slug: "paver-driveways",
    shortDescription:
      "Paver driveway installation for lasting curb appeal in Charlotte NC.",
    longDescription:
      "Replace cracked asphalt or plain concrete with a stunning paver driveway that sets your home apart. LAPlandscaping installs paver driveways in Charlotte, Huntersville, Cornelius, Davidson, and Matthews that handle heavy vehicle traffic while looking beautiful.",
    icon: "Milestone",
    category: "hardscape",
    keywords: [
      "paver driveway Charlotte NC",
      "driveway contractor Charlotte NC",
      "brick driveway Charlotte NC",
      "driveway pavers Huntersville NC",
    ],
    benefits: [
      "More durable than asphalt or poured concrete",
      "Individual pavers can be replaced if damaged",
      "Significantly boosts curb appeal and home value",
      "No cracking from tree roots or ground movement",
    ],
    faqs: [
      {
        question: "How long do paver driveways last in North Carolina?",
        answer:
          "Properly installed paver driveways last 25–50+ years in Charlotte's climate. Unlike asphalt, pavers don't soften in summer heat or crack in winter freezes.",
      },
    ],
  },
  {
    name: "Fire Pits & Fireplaces",
    slug: "fire-pits",
    shortDescription:
      "Custom fire pits and outdoor fireplaces for Charlotte area backyards.",
    longDescription:
      "Create the ultimate gathering spot with a custom fire pit or outdoor fireplace built by LAPlandscaping. We design and build gas and wood-burning fire features using natural stone, brick, and block across all Mecklenburg County communities.",
    icon: "Flame",
    category: "hardscape",
    keywords: [
      "fire pit installation Charlotte NC",
      "outdoor fireplace Charlotte NC",
      "custom fire pit Huntersville NC",
      "backyard fire feature NC",
    ],
    benefits: [
      "Extends outdoor season year-round in NC",
      "Creates a natural gathering focal point",
      "Adds ambiance and character",
      "Custom built to match your patio design",
    ],
    faqs: [
      {
        question: "Do I need a permit for a fire pit in Charlotte NC?",
        answer:
          "Charlotte-Mecklenburg has specific regulations on open burning. Enclosed gas fire pits and outdoor fireplaces generally require no permit, while wood-burning pits may have restrictions. We advise you on compliance before every build.",
      },
    ],
  },
  {
    name: "Outdoor Living Spaces",
    slug: "outdoor-living-spaces",
    shortDescription:
      "Complete outdoor living space design and build in Charlotte NC.",
    longDescription:
      "LAPlandscaping creates complete outdoor living environments — combining patios, pergolas, outdoor kitchens, fire features, seating walls, and lighting into one cohesive design. We serve homeowners throughout Mecklenburg County who want a true outdoor room.",
    icon: "TreePine",
    category: "hardscape",
    keywords: [
      "outdoor living space Charlotte NC",
      "outdoor living contractor Charlotte NC",
      "backyard transformation Charlotte NC",
      "outdoor room Charlotte NC",
    ],
    benefits: [
      "Designed as one cohesive outdoor environment",
      "Increases livable square footage",
      "Full project management from design to completion",
      "Highest ROI of any home improvement in Charlotte market",
    ],
    faqs: [
      {
        question: "Do you offer design services before building?",
        answer:
          "Yes. We start every outdoor living project with a free on-site consultation and design concept. We walk you through material choices, layouts, and options before breaking ground.",
      },
    ],
  },
  {
    name: "Irrigation System Installation",
    slug: "irrigation-installation",
    shortDescription:
      "New sprinkler system design and installation across Charlotte and Lake Norman.",
    longDescription:
      "A professionally installed irrigation system by LAPlandscaping ensures your lawn and landscape stay green all summer without wasted water. We design zone-by-zone sprinkler systems for residential properties throughout Charlotte, Huntersville, Cornelius, Davidson, and Matthews NC.",
    icon: "Droplets",
    category: "irrigation",
    keywords: [
      "irrigation system installation Charlotte NC",
      "sprinkler system installation Huntersville NC",
      "irrigation contractor Charlotte NC",
      "lawn irrigation system NC",
    ],
    benefits: [
      "Saves water with smart zone control",
      "Eliminates hand-watering and forgetting",
      "Protects your landscape investment",
      "Smart controllers sync with local weather data",
    ],
    faqs: [
      {
        question: "How long does a sprinkler system installation take?",
        answer:
          "A typical residential irrigation installation in Charlotte NC takes 1–2 days. Larger properties with many zones may take 2–3 days. We leave your lawn looking clean with no visible disruption.",
      },
      {
        question: "What brands of irrigation equipment do you install?",
        answer:
          "We install Rain Bird, Hunter, and Toro irrigation systems — the industry leaders used by professional landscapers throughout Mecklenburg County.",
      },
    ],
  },
  {
    name: "Irrigation Repair",
    slug: "irrigation-repair",
    shortDescription:
      "Fast irrigation and sprinkler system repair in Charlotte and Mecklenburg County.",
    longDescription:
      "Broken sprinkler head? Leaking valve? Low pressure zones? LAPlandscaping diagnoses and repairs all irrigation system problems for homeowners across Charlotte, Huntersville, Cornelius, Davidson, and Matthews. Our technicians are stocked and ready to fix any brand or system.",
    icon: "Wrench",
    category: "irrigation",
    keywords: [
      "irrigation repair Charlotte NC",
      "sprinkler repair Charlotte NC",
      "broken sprinkler head repair NC",
      "irrigation system repair Huntersville NC",
    ],
    benefits: [
      "Same-week service in most cases",
      "All brands repaired (Rain Bird, Hunter, Toro)",
      "Honest diagnosis — no upselling",
      "Technicians based in Mecklenburg County",
    ],
    faqs: [
      {
        question: "My sprinkler system has a zone that won't turn on — what's wrong?",
        answer:
          "The most common causes are a failed solenoid valve, damaged wire, or faulty controller zone output. Our technicians diagnose and repair all three as part of our irrigation repair service in Charlotte NC.",
      },
    ],
  },
  {
    name: "Irrigation Winterization",
    slug: "irrigation-winterization",
    shortDescription:
      "Sprinkler system blow-out and winterization service in Mecklenburg County.",
    longDescription:
      "Protect your irrigation investment before the first freeze. LAPlandscaping provides professional sprinkler winterization (blow-out) service for homeowners in Charlotte, Huntersville, Cornelius, Davidson, and Matthews NC every fall.",
    icon: "Snowflake",
    category: "irrigation",
    keywords: [
      "irrigation winterization Charlotte NC",
      "sprinkler blow-out Charlotte NC",
      "winterize irrigation system NC",
      "sprinkler winterization Huntersville NC",
    ],
    benefits: [
      "Prevents costly freeze damage to pipes and heads",
      "Performed with commercial-grade air compressors",
      "Scheduled in advance — no last-minute scramble",
      "Includes system check for any damage found",
    ],
    faqs: [
      {
        question: "When should I winterize my sprinkler system in Charlotte NC?",
        answer:
          "In Mecklenburg County, we recommend scheduling winterization in October or early November, before temperatures consistently drop below freezing. Charlotte averages its first freeze around November 15.",
      },
    ],
  },
  {
    name: "Sod Installation",
    slug: "sod-installation",
    shortDescription:
      "Professional sod installation for instant lawns in Charlotte and Mecklenburg County.",
    longDescription:
      "Get a beautiful, instant lawn with professional sod installation by LAPlandscaping. We install Bermuda, Zoysia, and Fescue sod for new construction, lawn renovations, and bare spots throughout Mecklenburg County.",
    icon: "Leaf",
    category: "landscape",
    keywords: [
      "sod installation Charlotte NC",
      "sod contractor Charlotte NC",
      "Bermuda sod Charlotte NC",
      "Zoysia sod installation NC",
      "lawn installation Huntersville NC",
    ],
    benefits: [
      "Instant lawn — no waiting for seed to grow",
      "Eliminates erosion immediately after installation",
      "Locally sourced sod acclimated to Charlotte climate",
      "Proper grading and soil preparation included",
    ],
    faqs: [
      {
        question: "What type of sod is best for Charlotte NC?",
        answer:
          "Bermuda grass is the most popular choice for Charlotte's hot summers — it's drought-tolerant and handles heavy foot traffic. Zoysia is excellent for lower-maintenance lawns, and Fescue works best in shady yards.",
      },
    ],
  },
];

export const serviceMap = Object.fromEntries(services.map((s) => [s.slug, s]));

export const hardscapeServices = services.filter((s) => s.category === "hardscape");
export const irrigationServices = services.filter((s) => s.category === "irrigation");
export const landscapeServices = services.filter((s) => s.category === "landscape");
