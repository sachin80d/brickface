// Content taken from www.brickface.com (titles, navigation, contact details).
const BASE = "https://www.brickface.com";

export const site = {
  name: "Garden State Brickface and Siding",
  phone: "(908) 241-5900",
  phoneHref: "tel:9082415900",
  quoteHref: "#quote",
  license: "NJ Contractor License # 13VH01489500",
  address: "201 Wescott Dr, Rahway, NJ 07065",
  hours: "Open Mon to Fri 9am – 5pm",
  description:
    "Family-owned NJ exterior contractor since 1953. Brickface, stucco, siding, windows, roofing, masonry. 4.9★ 260+ reviews. Free 24-hr estimate.",
};

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

const l = (label: string, path: string) => ({ label, href: `${BASE}/${path}` });

export const nav: NavItem[] = [
  {
    ...l("Brickface & Stucco", "brickface"),
    children: [
      l("Brickface", "brickface"),
      l("Brickface Resurfacing", "brickface-resurfacing"),
      l("Stucco", "stucco"),
      l("Stucco Repair", "stucco-repair"),
      l("Stucco Installation", "stucco-installation"),
      l("Stucco Remediation", "stucco-remediation"),
      l("EIFS", "eifs"),
    ],
  },
  {
    ...l("Siding", "siding"),
    children: [
      l("Vinyl Siding", "vinyl-siding"),
      l("Insulated Vinyl Siding", "insulated-vinyl-siding"),
      l("Siding Replacement", "siding-replacement"),
      l("Stone Veneer", "stone-veneer"),
      l("Fiber Cement Painting", "fiber-cement-painting"),
    ],
  },
  {
    ...l("Windows", "windows"),
    children: [
      l("Window Replacement", "window-replacement"),
      l("Window Installation", "window-installation"),
      l("Energy Efficient Windows", "energy-efficient-windows"),
      l("Types of Windows", "window-types"),
      l("Storm Doors", "storm-doors"),
    ],
  },
  {
    ...l("Roofing", "roofing"),
    children: [
      l("Roof Replacement", "roof-replacement"),
      l("Asphalt Shingle Roofs", "asphalt-shingle-roof"),
      l("CertainTeed Landmark", "certainteed-landmark"),
      l("Local Roofers", "local-roofers"),
    ],
  },
  {
    ...l("Gutters", "gutters"),
    children: [
      l("Gutter Installation", "gutter-installation"),
      l("Gutter Replacement", "gutter-replacement"),
      l("Gutter Guards", "gutter-guards"),
      l("Seamless Gutters", "seamless-gutters"),
    ],
  },
  {
    ...l("Resurfacing", "resurfacing"),
    children: [
      l("Restoration", "restoration"),
      l("Masonry", "masonry"),
      l("Masonry Repair", "masonry-repair"),
      l("Foundation Repair", "foundation-repair"),
      l("Chimney Repair", "chimney-repair"),
      l("Stair Resurfacing", "stair-resurfacing"),
    ],
  },
  {
    ...l("House Painting", "house-painting"),
    children: [
      l("Exterior Painters", "exterior-painters"),
      l("Stucco Painting", "stucco-painting"),
      l("Waterproofing", "waterproofing"),
      l("Insulation", "insulation"),
    ],
  },
  {
    ...l("Commercial", "commercial"),
    children: [
      l("Commercial Roofing", "commercial-roofing"),
      l("Commercial Siding", "commercial-siding"),
      l("Commercial Stucco", "commercial-stucco"),
      l("Commercial Masonry", "commercial-masonry"),
      l("Commercial Windows", "commercial-windows"),
    ],
  },
  {
    ...l("About", "about"),
    children: [
      l("About Us", "about"),
      l("Reviews", "reviews"),
      l("Financing", "financing"),
      l("Case Studies", "case-studies"),
      l("Blog", "blog"),
      l("FAQ", "faq"),
      l("Service Area", "service-area"),
      l("Specials", "specials"),
    ],
  },
];

/** The serhant-style header shows 5 primary links; the rest live in the Menu panel. */
export const primaryNav = nav.filter((n) =>
  ["Brickface & Stucco", "Siding", "Windows", "Roofing", "Commercial"].includes(n.label),
);

/** Service pills in the hero (serhant's Buy / Rent / Sell / Agents spot). Plain links:
 *  for now they point at the brickface.com service pages; swap to the new site's pages later. */
export const heroServiceLinks = [
  { label: "Brickface & Stucco", href: `${BASE}/brickface` },
  { label: "Siding", href: `${BASE}/siding` },
  { label: "Roofing", href: `${BASE}/roofing` },
  { label: "Windows", href: `${BASE}/windows` },
  { label: "Gutters", href: `${BASE}/gutters` },
  { label: "Resurfacing", href: `${BASE}/resurfacing` },
  { label: "House Painting", href: `${BASE}/house-painting` },
  { label: "Commercial", href: `${BASE}/commercial` },
];

/** Service Type options from the brickface.com quote form. */
export const serviceTypes = [
  "Brickface & Stucco",
  "Siding",
  "Roofing",
  "Windows",
  "Gutters",
  "Masonry",
  "House Painting",
  "Other",
] as const;

export const legal = {
  termsHref: "https://www.brickface.com/terms-of-use",
  privacyHref: "https://www.brickface.com/privacy-policy",
};

/** Awards & certifications shown on brickface.com (images in public/badges). */
export const badges = [
  { src: "/badges/angi.png", alt: "Angi Super Service Award 2024", w: 189, h: 200 },
  { src: "/badges/businessrate.png", alt: "BusinessRate Best of 2025", w: 210, h: 200 },
  { src: "/badges/nari.png", alt: "NARI Awards Winner", w: 200, h: 200 },
  { src: "/badges/shinglemaster.png", alt: "Select ShingleMaster CertainTeed", w: 209, h: 200 },
  { src: "/badges/70years.png", alt: "73+ Years of Expertise", w: 209, h: 200 },
  { src: "/badges/mbe.png", alt: "MBE Certification — National Minority Supplier Development Council", w: 173, h: 200 },
] as const;

/** Footer content — from the brickface.com footer (as published there). */
const ft = (label: string, path: string) => ({ label, href: `${BASE}${path}` });

export const footer = {
  about:
    "Founded in 1953, Garden State Brickface and Siding is the premier full-service exterior home improvement & repair company specializing in stucco & brickface serving Central and Northern New Jersey, including Sussex and Hunterdon counties.",
  /* serhant-style groupings of the brickface.com quick links (every quick link appears once) */
  bigLinks: [
    ft("Brickface & Stucco", "/brickface"),
    ft("Siding", "/siding"),
    ft("Roofing", "/roofing"),
    ft("Windows", "/windows"),
    ft("Gutters", "/gutters"),
    ft("House Painting", "/house-painting"),
    ft("Commercial", "/commercial"),
  ],
  columns: [
    {
      title: "More Services",
      links: [
        ft("Stucco", "/stucco"),
        ft("EIFS", "/eifs"),
        ft("Stone Veneer", "/stone-veneer"),
        ft("Vinyl Siding", "/vinyl-siding"),
        ft("Masonry", "/masonry"),
        ft("Waterproofing", "/waterproofing"),
        ft("Chimneys", "/chimneys"),
        ft("Stair Repairs", "/stair-repairs"),
      ],
    },
    {
      title: "Company",
      links: [
        ft("About", "/about"),
        ft("Service Areas", "/service-area"),
        ft("Financing Options", "/financing"),
        ft("Case Studies", "/case-studies"),
        ft("FAQ", "/faq"),
        ft("Contact Us", "/contact"),
      ],
    },
  ],
  hours: "Open Mon to Fri 9am – 5pm",
  licensed: "Fully Licensed, Insured and Bonded",
  social: [
    {
      kind: "google",
      label: "Google Business Profile",
      href: "https://www.google.com/maps/place/Garden+State+Brickface+and+Siding/@40.5956373,-74.2866901,17z/data=!3m2!4b1!5s0x89c3b4746a51fb95:0x826e55ba2eee603c!4m6!3m5!1s0x89c3b4746be7bafb:0x9b908c18b5b0a9f0!8m2!3d40.5956333!4d-74.2841152!16s%2Fg%2F11bw1znytp",
    },
    { kind: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/organization/105090061/" },
    { kind: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@garden.state.brickface" },
    { kind: "instagram", label: "Instagram", href: "https://www.instagram.com/gardenstatebrickface_" },
    { kind: "youtube", label: "YouTube", href: "https://www.youtube.com/channel/UCU41AILU49jNMp_Qdcuwx7g" },
  ] as const,
  legal: [ft("Privacy Policy", "/privacy-policy"), ft("Terms Of Use", "/terms-of-use"), ft("Sitemap", "/sitemap-page")],
  mbeVerify: "https://www.credly.com/go/lY0LrE2GsqVNiA29FzGIoQ",
};
