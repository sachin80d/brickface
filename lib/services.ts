// "A Full Range of Exterior Home Services" — the three service groups from brickface.com.
//
// SOURCE OF EACH FIELD
//   title, details, href ............... brickface.com (as published)
//   caseStudy .......................... before/after photos from the closest-matching brickface.com
//                                        case study (all are commercial projects; captions cropped off)
//   rating ............................. company-wide Google rating (4.9), not per service
//   description ........................ DRAFT copy written from the details list — review before launch
//   startsAt, duration ................. PLACEHOLDERS — brickface.com publishes no prices or timelines.
//                                        Replace with real figures (or remove) before launch.

const BASE = "https://www.brickface.com";

export type ServiceDetail = { name: string; text: string };

export type ServiceGroup = {
  id: string;
  title: string;
  rating: number;
  reviewsLabel: string;
  startsAt: string; // PLACEHOLDER
  duration: string; // PLACEHOLDER
  details: ServiceDetail[];
  description: string; // DRAFT
  href: string;
  /** service pre-selected in the quote form by "Request a Quote Today" (one of serviceTypes in lib/site.ts) */
  quoteService: string;
  caseStudy: CaseStudy;
};

export type CaseStudy = {
  name: string;
  href: string;
  width: number;
  height: number;
  before: { src: string; alt: string };
  after: { src: string; alt: string };
};

const caseStudy = (slug: string, name: string, beforeAlt: string, afterAlt: string): CaseStudy => ({
  name,
  href: `${BASE}/case-study/${slug}`,
  width: 912,
  height: 620,
  before: { src: `/case-studies/${slug}/before.jpg`, alt: `${name} — before: ${beforeAlt}` },
  after: { src: `/case-studies/${slug}/after.jpg`, alt: `${name} — after: ${afterAlt}` },
});

export const sectionIntro = {
  eyebrow: "How We Help",
  title: "A Full Range of Exterior Home Services",
  lead: "Whether you seek a modern aesthetic or durable, low-maintenance options, our skilled professionals bring over seven decades of experience to every project, ensuring top-notch craftsmanship to all exterior home projects — and we have the track record to back it up.",
};

export const serviceGroups: ServiceGroup[] = [
  {
    id: "finishes-facades",
    title: "Exterior Finishes & Facades",
    rating: 4.9,
    reviewsLabel: "Google rating",
    startsAt: "$X,XXX",
    duration: "X–X weeks",
    details: [
      { name: "Brickface", text: "Installation & Resurfacing" },
      { name: "Stucco (Traditional)", text: "Installation, Repair & Resurfacing" },
      { name: "EIFS", text: "Installation & Upgrades" },
      { name: "Stone Veneer", text: "Manufactured Stone Installation, Accent Walls" },
    ],
    description:
      "Give your home a durable, distinctive face. From classic brickface and traditional stucco to EIFS and manufactured stone veneer, our crews install, repair and resurface facades built to handle New Jersey weather.",
    href: `${BASE}/brickface`,
    quoteService: "Brickface & Stucco",
    caseStudy: caseStudy("west-90th-street", "West 90th Street Condominium Association", "original street-level brick facade", "new pre-cast limestone facade"),
  },
  {
    id: "siding-roofing",
    title: "Siding, Roofing & Protective Services",
    rating: 4.9,
    reviewsLabel: "Google rating",
    startsAt: "$X,XXX",
    duration: "X–X weeks",
    details: [
      { name: "Vinyl Siding", text: "New Installation, Insulated Options, Full Replacement" },
      { name: "Roofing", text: "Asphalt Shingle Roofs, Roof Replacement (CertainTeed Landmark Systems)" },
      { name: "Gutters & Drainage", text: "Seamless Gutters, Gutter Guard Systems" },
    ],
    description:
      "Protect your home from the top down. Insulated vinyl siding, CertainTeed Landmark roofing systems and seamless gutters work together to keep water out and curb appeal up.",
    href: `${BASE}/siding`,
    quoteService: "Siding",
    caseStudy: caseStudy("windsor-court", "Windsor Court", "fire-damaged facade with boarded windows", "restored facade after waterproofing and repairs"),
  },
  {
    id: "masonry-upgrades",
    title: "Masonry & Home Upgrades",
    rating: 4.9,
    reviewsLabel: "Google rating",
    startsAt: "$X,XXX",
    duration: "X–X weeks",
    details: [
      { name: "Masonry Repair", text: "Tuckpointing, Foundation Repair, Stair & Chimney Resurfacing" },
      { name: "Windows", text: "Replacement Windows, Energy-Efficient Options" },
      { name: "Exterior Painting", text: "Stucco & EIFS Coatings, Trim & Accent Painting" },
    ],
    description:
      "Restore what's worn and upgrade what's dated. Our masons rebuild steps, chimneys and foundations, while energy-efficient windows and fresh exterior coatings finish the job.",
    href: `${BASE}/masonry`,
    quoteService: "Masonry",
    caseStudy: caseStudy("landmark-building", "Landmark Building", "facade under scaffolding before cleaning and repointing", "cleaned and repointed brick facade"),
  },
];
