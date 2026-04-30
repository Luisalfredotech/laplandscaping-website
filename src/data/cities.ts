export interface City {
  name: string;
  slug: string;
  county: string;
  state: string;
  stateAbbr: string;
  zip: string;
  description: string;
  neighborhoods: string[];
  hardscapeSlug: string;
  irrigationSlug: string;
}

export const cities: City[] = [
  {
    name: "Charlotte",
    slug: "charlotte",
    county: "Mecklenburg",
    state: "North Carolina",
    stateAbbr: "NC",
    zip: "28202",
    description:
      "Charlotte is the largest city in North Carolina and the county seat of Mecklenburg County, known for its growing suburbs and high demand for outdoor living upgrades.",
    neighborhoods: [
      "South End",
      "Myers Park",
      "Dilworth",
      "NoDa",
      "Uptown",
      "Ballantyne",
      "Steele Creek",
      "University City",
      "Plaza Midwood",
      "Southpark",
    ],
    hardscapeSlug: "hardscape-contractor-charlotte-nc",
    irrigationSlug: "irrigation-contractor-charlotte-nc",
  },
  {
    name: "Huntersville",
    slug: "huntersville",
    county: "Mecklenburg",
    state: "North Carolina",
    stateAbbr: "NC",
    zip: "28078",
    description:
      "Huntersville is one of the fastest-growing towns in North Carolina, located on the northern shore of Lake Norman. Homeowners here invest heavily in premium outdoor living spaces.",
    neighborhoods: [
      "Birkdale Village",
      "Skybrook",
      "Vermillion",
      "Cedarfield",
      "Northstone",
      "Wynfield",
      "Nantz Road area",
      "Macaulay",
    ],
    hardscapeSlug: "hardscape-contractor-huntersville-nc",
    irrigationSlug: "irrigation-contractor-huntersville-nc",
  },
  {
    name: "Cornelius",
    slug: "cornelius",
    county: "Mecklenburg",
    state: "North Carolina",
    stateAbbr: "NC",
    zip: "28031",
    description:
      "Cornelius sits on the eastern shore of Lake Norman, attracting affluent homeowners who prioritize curb appeal, outdoor entertaining spaces, and professionally maintained lawns.",
    neighborhoods: [
      "The Peninsula",
      "Antiquity",
      "Westmoreland",
      "Bailey Road area",
      "Jetton Road area",
      "Lake Norman waterfront",
    ],
    hardscapeSlug: "hardscape-contractor-cornelius-nc",
    irrigationSlug: "irrigation-contractor-cornelius-nc",
  },
  {
    name: "Davidson",
    slug: "davidson",
    county: "Mecklenburg",
    state: "North Carolina",
    stateAbbr: "NC",
    zip: "28036",
    description:
      "Davidson is a charming college town on Lake Norman known for its walkable downtown and historic character. Residents value beautiful landscapes that complement the town's aesthetic.",
    neighborhoods: [
      "Downtown Davidson",
      "River Run",
      "Davidson Landing",
      "Griffith Street area",
      "Potts-Sloan-Beattie area",
      "Lake Norman waterfront",
    ],
    hardscapeSlug: "hardscape-contractor-davidson-nc",
    irrigationSlug: "irrigation-contractor-davidson-nc",
  },
  {
    name: "Matthews",
    slug: "matthews",
    county: "Mecklenburg",
    state: "North Carolina",
    stateAbbr: "NC",
    zip: "28105",
    description:
      "Matthews is a thriving suburb southeast of Charlotte with established neighborhoods and strong community pride. Homeowners here frequently invest in outdoor renovations to increase property values.",
    neighborhoods: [
      "Matthews Township",
      "Sardis Forest",
      "Calloway Creek",
      "Stumptown area",
      "Weddington Road corridor",
      "Downtown Matthews",
    ],
    hardscapeSlug: "hardscape-contractor-matthews-nc",
    irrigationSlug: "irrigation-contractor-matthews-nc",
  },
];

export const cityMap = Object.fromEntries(cities.map((c) => [c.slug, c]));

export const allServiceAreas = cities.map((c) => c.name);
