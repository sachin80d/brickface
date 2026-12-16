// Case studies — all text and photos from brickface.com/case-studies (as published there).
// Photos: the listing image for each project, with the burned-in caption bar cropped off.

const BASE = "https://www.brickface.com";

export type CaseStudyCard = {
  slug: string;
  name: string;
  location: string; // short form for the card
  address: string; // full location line from the case study page
  category: string;
  headline: string;
  challenge: string;
  services: string[];
  image: string;
  href: string;
};

export const caseStudiesIntro = {
  eyebrow: "Our Case Studies",
  title: "Get a Firsthand Feel for the Transformation We Can Provide",
};

export const allCaseStudiesHref = `${BASE}/case-studies`;

export const caseStudies: CaseStudyCard[] = [
  {
    slug: "west-90th-street",
    name: "West 90th Street Condominium Association",
    location: "Manhattan, NY",
    address: "175 West 90th Street, Manhattan, New York, NY",
    category: "Commercial Before & After",
    headline: "Upgrading This NYC Brick Facade with Pre-cast Limestone Panels",
    challenge: "The Condo Board governing this Manhattan, New York apartment building wanted to upgrade the aesthetics of the street-level elevation and eliminate the monotony of an all-brick facade.",
    services: ["Pre-cast GFRC Wall Panels", "Pre-cast Trim Pieces", "Architectural Drawing Coordination", "Facade Upgrade"],
    image: "/case-studies/west-90th-street/card.jpg",
    href: `${BASE}/case-study/west-90th-street`,
  },
  {
    slug: "blair-academy",
    name: "Blair Academy",
    location: "Blairstown, NJ",
    address: "2 Park Street, Blairstown, Warren County, NJ",
    category: "Commercial Before & After",
    headline: "Entrusting Us to Renovate and Restore an Historic Warren County, NJ Institution",
    challenge: "To restore the masonry exterior of four historic buildings located in Blairstown, Warren County, NJ to their original state — preserving character and craftsmanship that span well over a century.",
    services: ["Stone Lintel Replacement", "10-Foot Slate Step Replacement", "Stone Pointing", "Parapet Replacement", "Powerwashing", "Stone Chimney Stack Removal", "Masonry Waterproofing", "Stucco Water-Repellent Treatment"],
    image: "/case-studies/blair-academy/card.jpg",
    href: `${BASE}/case-study/blair-academy`,
  },
  {
    slug: "clermont-cove",
    name: "Clermont Cove Condominium Association",
    location: "Jersey City, NJ",
    address: "1 Greene Street, Jersey City, Hudson County, NJ",
    category: "Commercial Before & After",
    headline: "Complicated Hudson County, NJ Project Requires Multiple Solutions",
    challenge: "Multiple circular glass atriums in this Jersey City, NJ apartment building created a rigging challenge. The original building construction was hollow block and very porous brick, which caused extensive water infiltration throughout the envelope.",
    services: ["Parapet Wall Flashing", "Decothane & Atrium Flashing", "Pier Wall Base Flashing", "Balcony Floor Decothane Coatings", "Coping & Brick Replacement"],
    image: "/case-studies/clermont-cove/card.jpg",
    href: `${BASE}/case-study/clermont-cove`,
  },
  {
    slug: "dream-downtown",
    name: "Dream Downtown Hotel",
    location: "Manhattan, NY",
    address: "355 West 16th Street, Manhattan, New York, NY",
    category: "Commercial Before & After",
    headline: "Waterproof Exterior Substrate with Difficult Penetrations",
    challenge: "Waterproofing the exterior substrate of this large Manhattan hotel, which had difficult penetrations — particularly around the large round recessed windows at varying degrees of depth created by an existing sloping wall. Additional complications included Henry Air-Bloc blistering when installed at recommended thickness on new sheathing, moisture concerns during roofing installation over exposed concrete, multiple penetration types in confined spaces, and placing pavers and ballast on rooftops with limited access and movement room.",
    services: ["Henry Blueskin & Air-Bloc 21 Waterproofing (95,000 SF)", "Sto Hard Coat Stucco System", "Henry 790-11 Hot Applied Asphalt Roofing (24,000 SF)", "Cement-Board Substrate"],
    image: "/case-studies/dream-downtown/card.jpg",
    href: `${BASE}/case-study/dream-downtown`,
  },
  {
    slug: "landmark-building",
    name: "Landmark Building",
    location: "Manhattan, NY",
    address: "27 West 67th Street, between Central Park West & Columbus Avenue, Manhattan, NY",
    category: "Commercial Before & After",
    headline: "Landmark New York City Apartment Building Required Greater Scrutiny and Care",
    challenge: "The board decided to repoint most of the pier brick in the front façade, which required matching the color and profile of the original joints. This proved to be harder than a typical masonry joint. Additionally, the bricks could not be damaged by the old mortar-removal process — otherwise they would have to be replaced. Additional challenges included removing and installing larger bluestone sills, cleaning red smooth jamb bricks with higher porosity, cleaning decades-old limestone soiling, locating matching brick samples for front and rear elevations, and discovering brick variations above the 11th floor during the gable rebuilding.",
    services: ["Local Law 11 Repairs", "Front Facade Cleaning", "Spot Pointing & Brick Repairs", "Lintel Replacement", "Bluestone & Limestone Patching (Cathedral Stone)", "Window Caulking & Maintenance", "Spandrel Beam Waterproofing", "Parapet Wall Restoration with Gables & Coping Stones"],
    image: "/case-studies/landmark-building/card.jpg",
    href: `${BASE}/case-study/landmark-building`,
  },
  {
    slug: "ny-methodist",
    name: "New York Methodist Hospital",
    location: "Brooklyn, NY",
    address: "506 Sixth Street, Brooklyn, NY",
    category: "Commercial Before & After",
    headline: "Local Law 11 Repairs to Important Brooklyn Hospital",
    challenge: "In addition to the work called for on the engineer's Local Law 11 plans and specifications, each area had to be inspected with the engineer for additional work. Given the myriad of buildings constructed over the years, scaffold equipment had to be set up and moved to each location multiple times. Some locations proved to be very difficult due to tight areas and limited space. Obstacles had to be removed and reinstalled. Not all the buildings were accessible from all the roofs, and work in some sections had to be done under strict time restrictions due to patient care. In all cases, hospital operations could not be impeded.",
    services: ["Parapet Wall Rebuild (Two Terraces)", "Control Joint Caulking", "Lintel & Brick Replacement", "Repointing", "Stucco Repairs", "Concrete & Coping Repairs", "Large Sill Replacement", "Window Repairs", "Decorative Stone Repairs (Cathedral Stone)", "Metal Cladding Repairs"],
    image: "/case-studies/ny-methodist/card.jpg",
    href: `${BASE}/case-study/ny-methodist`,
  },
  {
    slug: "peninsula-hotel",
    name: "The Peninsula Hotel",
    location: "Manhattan, NY",
    address: "700 Fifth Avenue, Manhattan, New York, NY",
    category: "Commercial Before & After",
    headline: "Restoration of NYC Landmark Hotel Requires Diplomacy and Close Cooperation",
    challenge: "To do extensive restoration while access to this historic New York City landmark building in Manhattan was limited due to the proximity of surrounding structures and business needs. Additionally, hotel leadership wanted to ensure that guest experiences and functions remained unaffected, and adjacent Fifth Avenue luxury retailers also needed protection from customer inconvenience during the work.",
    services: ["Brick Masonry Repair & Replacement", "Decorative Stone Repair", "Stucco Repair & Replacement", "Lintel Replacement", "Spandrel Beam Cleaning & Rustproof Coating", "Masonry Cleaning & Rustproof Coating", "Mechanical Room Louver Repair"],
    image: "/case-studies/peninsula-hotel/card.jpg",
    href: `${BASE}/case-study/peninsula-hotel`,
  },
  {
    slug: "vornado-realty",
    name: "Vornado Realty Trust Corporate Headquarters",
    location: "Paramus, NJ",
    address: "210 Route 4 East, Paramus, Bergen County, NJ",
    category: "Commercial Before & After",
    headline: "Renovation in Bergen County, NJ Presents Unique Challenges",
    challenge: "Original construction for this Bergen County, New Jersey office building created many unforeseen problems that were not identified in the original engineering report. For example, when the parapet wall was taken down it exposed that the interior CMU was not grouted.",
    services: ["Parapet Wall Replacement", "GFRC Cornice Installation", "Structural Steel Reinforcement", "Powerwashing", "Brick Pointing", "Water Repellent Coating", "Tnemec Window Frame Coating"],
    image: "/case-studies/vornado-realty/card.jpg",
    href: `${BASE}/case-study/vornado-realty`,
  },
  {
    slug: "windsor-court",
    name: "Windsor Court",
    location: "Manhattan, NY",
    address: "131 & 155 East 31st Street, Manhattan, New York, NY",
    category: "Commercial Before & After",
    headline: "Restoration of Facade After Hurricane Irene and a Fire",
    challenge: "After having to demobilize for Hurricane Irene and remobilize, multiple areas of the two towers in Manhattan, NYC were reporting substantial water intrusion at the floor level which had not been part of the original New York Local Law 11 work. After investigation with the building's hired engineer, it was determined that the old PVC waterproofing behind the brick had deteriorated to the point where it was brittle and cracking. This was causing leaks into the various apartments under driving rain. Several months after completion, a fire that started on the 3rd floor terrace damaged several floors of brickwork including precast work around the perimeter parapet wall which had to be fixed in a timely manner. Additionally, the dark heavy smoke from the fire had stained the brick facade up 10 floors, which required finding the best cleaning method to get the results the owner sought.",
    services: ["Local Law 11 Control-Joint & Pointing Repairs", "Brick Replacement", "AC Sleeve Caulking", "Concrete Eyebrow Repairs", "Grace Bituthene 4000 Waterproofing", "Fire-Damage Brick Restoration", "Coping Stone Fabrication", "Prosoco Facade Cleaning"],
    image: "/case-studies/windsor-court/card.jpg",
    href: `${BASE}/case-study/windsor-court`,
  },
];
