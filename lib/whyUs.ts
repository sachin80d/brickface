// "Why Choose Us" — copy from brickface.com (as published there).

export type WhyPoint = { label: string; text: string };
export type WhyItem = { icon: "legacy" | "quality" | "team" | "accountability"; title: string; points: WhyPoint[] };

export const whyIntro = {
  eyebrow: "Why Choose Us",
  titleLines: ["One Partner from Start to Finish.", "Total Accountability Guaranteed."],
};

export const whyItems: WhyItem[] = [
  {
    icon: "legacy",
    title: "73 Years of Proven Legacy",
    points: [
      {
        label: "The Original",
        text: "Pioneers of the Brickface Stucco system since 1953, serving the NJ & NY Metro area for over seven decades.",
      },
      { label: "Authentic Methods", text: "We use time-tested techniques, never cheap imitations." },
    ],
  },
  {
    icon: "quality",
    title: "Guaranteed Quality",
    points: [
      {
        label: "Heritage-Grade Craftsmanship",
        text: "Specialized in precise brick color matching and high-performance waterproofing.",
      },
      { label: "Cohesive Design", text: 'One unified vision for your home, avoiding a "patchwork" contractor look.' },
    ],
  },
  {
    icon: "team",
    title: "One Team, All Responsibilities",
    points: [
      {
        label: "Full-Service Exterior",
        text: "We handle everything—masonry, siding, and roofing—with one expert team.",
      },
      {
        label: "Single Point of Contact",
        text: "No juggling subcontractors, get simplified communication and total transparency.",
      },
    ],
  },
  {
    icon: "accountability",
    title: "Total Accountability",
    points: [
      { label: "Comprehensive Warranty", text: "Full coverage on both materials and labor." },
      { label: "Proven Trust", text: "4.9/5-star rating across 260+ verified reviews." },
    ],
  },
];
