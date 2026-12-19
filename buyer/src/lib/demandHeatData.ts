export type ProjectZone = "golf" | "dwarka" | "spr" | "new-gurgaon" | "manesar" | "golf-course-extension";
export type ProjectBudget = "1-3cr" | "3-6cr" | "6-10cr" | "10cr+";

export interface NewLaunchProject {
  id: string;
  developer: string;
  name: string;
  location: string;
  webUrl?: string;
  image: string;
  alt: string;
  price: string;
  zone: ProjectZone;
  budget: ProjectBudget;
  badges: { label: string; variant: "new" | "luxury" | "hot" | "rera" }[];
  meta: { val: string; key: string }[];
  amenities: string[];
  rera: string;
  description?: string;
  wide?: boolean;
  featured?: boolean;
}

export const projects: NewLaunchProject[] = [
  {
    id: "origen-oryza",
    developer: "Origen Realty",
    name: "The Oryza",
    location: "Sector 88A, Dwarka Expressway",
    webUrl: "https://kmaglobalproperty.in/the-oryza-sector-88a-gurgaon/",
    image: "/new-launch/Oryza.webp",
    alt: "Origen The Oryza Sector 88A Dwarka Expressway Gurgaon 3 BHK apartments",
    price: "₹3.65 Cr*",
    zone: "dwarka",
    budget: "3-6cr",
    badges: [
      { label: "New Launch", variant: "new" },
      { label: "3 BHK Only", variant: "luxury" },
    ],
    meta: [
      { val: "3 BHK", key: "Config" },
      { val: "8.26 Acres", key: "Land Area" },
      { val: "2 Towers", key: "Low Density" },
    ],
    amenities: [
      "1 Lakh sq.ft Clubhouse",
      "G+45 High-Rise Towers",
      "Landscaped Green Areas",
      "Wellness-Centric Design",
      "24/7 CCTV Security",
    ],
    rera: "RERA: GGM/1043/775/2026/15 | New Launch",
  },
  {
    id: "mvn-aero-one",
    developer: "MVN Infrastructure Projects LLP",
    name: "MVN Aero One",
    location: "Sector 37D, Dwarka Expressway",
    webUrl: "https://kmaglobalproperty.in/mvn-aeroone-sector-37d-gurugram/",
    image: "/new-launch/MVN-Aerone.webp",
    alt: "MVN Aero One Sector 37D Dwarka Expressway Gurgaon luxury apartments",
    price: "₹21 Lakh* EOI",
    zone: "dwarka",
    budget: "6-10cr",
    badges: [
      { label: "New Launch", variant: "new" },
      { label: "Luxury", variant: "luxury" },
    ],
    meta: [
      { val: "4.5 / 5.5 BHK", key: "Config" },
      { val: "2400-3300 sq.ft", key: "Size Range" },
      { val: "Sector 37D", key: "Location" },
    ],
    amenities: [
      "Luxury Apartments",
      "Dwarka Expressway Frontage",
      "Customizable Home Layouts",
      "Mixed-Use Colony",
    ],
    rera: "RERA: Registration under process (MVN Infrastructure Projects LLP) | New Launch",
  },
  {
    id: "godrej-verano",
    developer: "Godrej Properties",
    name: "Godrej Verano",
    location: "Sector 63A, Golf Course Extension Road",
    webUrl: "https://kmaglobalproperty.in/godrej-verano-sector-63a-gurugram/",
    image: "/new-launch/Godrej-Verano.webp",
    alt: "Godrej Verano Sector 63A Golf Course Extension Road Gurgaon luxury apartments",
    price: "₹5.91 Cr*",
    zone: "golf-course-extension",
    budget: "6-10cr",
    badges: [
      { label: "New Launch", variant: "new" },
      { label: "Miami-Style Luxury", variant: "luxury" },
    ],
    meta: [
      { val: "3 / 4 / 5 BHK", key: "Config" },
      { val: "2150-3900 sq.ft", key: "Size Range" },
      { val: "11.35 Acres", key: "Land Area" },
    ],
    amenities: [
      "Miami-Style Luxury Living",
      "Low-Density Planning (55 Units/Acre)",
      "624 Premium Residences",
      "Golf Course Extension Road Address",
    ],
    rera: "RERA: GGM/1081/813/2026/53 | New Launch",
  },

    {
    id: "lnt-aravista",
    developer: "L&T Realty",
    name: "L&T Aravista",
    location: "Sector 86, NH-48, Dwarka Expressway & SPR",
    webUrl: "https://kmaglobalproperty.in/lt-aravista_sec86/",
    image: "/new-launch/LNT-Aravista.webp",
    alt: "L&T Aravista Sector 86 Gurgaon 3 and 4 BHK luxury apartments",
    price: "₹4.43 Cr*",
    zone: "dwarka",
    budget: "3-6cr",
    badges: [
      { label: "New Launch", variant: "new" },
      { label: "L&T Realty", variant: "luxury" },
    ],
    meta: [
      { val: "3 & 4 BHK", key: "Config" },
      { val: "2,490-4,040 sq.ft", key: "Size Range" },
      { val: "20 Acres", key: "Land Parcel" },
    ],
    amenities: [
      "9.5 Acres Open Space",
      "5 Acre Central Green",
      "3.6 Lakh sq.ft Amenity Space",
      "7 High-Rise Towers",
      "Phase 1: 3 Towers, 450 Units",
    ],
    rera: "RERA: GGM/1106/838/2026/78 | Possession: Sept 2032",
  },

  
    {
    id: "ats-grandstand-phase-2",
    developer: "ATS HomeKraft",
    name: "ATS Grandstand Phase 2",
    location: "Sector 99A, Gopalpur, Dwarka Expressway",
    webUrl: "https://kmaglobalproperty.in/ats-grandstand/",
    image: "/new-launch/ATS-Grandstand.webp",
    alt: "ATS Grandstand Phase 2 Sector 99A Dwarka Expressway Gurgaon 3 and 4 BHK apartments",
    price: "₹2.7 Cr*",
    zone: "dwarka",
    budget: "1-3cr",
    badges: [
      { label: "New Launch", variant: "new" },
      { label: "Phase 2", variant: "luxury" },
    ],
    meta: [
      { val: "3 & 4 BHK", key: "Config" },
      { val: "2125-3000 sq.ft", key: "Size Range" },
      { val: "3.57 Acres", key: "Phase 2 Land" },
    ],
    amenities: [
      "Clubhouse",
      "Swimming Pool",
      "Amphitheatre",
      "Badminton & Basketball Courts",
      "Kids Play Area",
    ],
    rera: "RERA: GRG-PROJ-2297-2026 | Possession: Mar 2031 | ₹5L EOI Offer",
  },
  {
    id: "cocoa-county",
    developer: "County Group (ABA Corp)",
    name: "Cocoa County",
    location: "Sector 88A, Harsaru, Dwarka Expressway",
    webUrl: "https://kmaglobalproperty.in/cocoa-county/",
    image: "/new-launch/Cocoa-County.webp",
    alt: "Cocoa County Sector 88A Gurgaon luxury 3 and 4 BHK apartments by County Group",
    price: "₹4.15 Cr*",
    zone: "dwarka",
    budget: "3-6cr",
    badges: [
      { label: "New Launch", variant: "new" },
      { label: "Luxury", variant: "luxury" },
    ],
    meta: [
      { val: "3 & 4 BHK", key: "Config" },
      { val: "2592-4671 sq.ft", key: "Size Range" },
      { val: "844 Homes", key: "Total Units" },
    ],
    amenities: [
      "9 Towers, 25 Floors",
      "Gymnasium",
      "Premium Clubhouse",
      "Landscaped Greens",
      "Large Format Homes",
    ],
    rera: "RERA: GGM/1086/818/2026/58 | Possession: Dec 2032 | New Launch",
  },

    {
    id: "hero-the-palatial",
    developer: "Hero Realty (Hero Homes)",
    name: "Hero The Palatial",
    location: "Sector 104, Dwarka Expressway",
    webUrl: "https://kmaglobalproperty.in/hero-the-palatial/",
    image: "/new-launch/Hero-Palatial.webp",
    alt: "Hero The Palatial Sector 104 Dwarka Expressway Gurgaon luxury apartments",
    price: "₹5.04 Cr*",
    zone: "dwarka",
    budget: "3-6cr",
    badges: [
      { label: "New Launch", variant: "new" },
      { label: "European Theme", variant: "luxury" },
    ],
    meta: [
      { val: "3.5 & 4 BHK", key: "Config" },
      { val: "2833-3457 sq.ft", key: "Size Range" },
      { val: "650 Homes", key: "5 Towers" },
    ],
    amenities: [
      "11.5 Acres, 70% Open Space",
      "Swimming Pool & Spa",
      "Amphitheatre & Party Deck",
      "Cricket Pitch & Open Gym",
      "Chef on Call",
    ],
    rera: "RERA: RC/REP/HARERA/GGM/906/638/2025/09 | New Launch",
  },
  {
    id: "wal-serenia",
    developer: "WAL Developments",
    name: "WAL Serenia",
    location: "Sector 92, New Gurugram",
    webUrl: "https://kmaglobalproperty.in/wal-serenia/",
    image: "/new-launch/Wal-Serenia.webp",
    alt: "WAL Serenia Wellness Residences Sector 92 Gurgaon luxury 3 BHK apartments",
    price: "₹1.47 Cr*",
    zone: "dwarka",
    budget: "1-3cr",
    badges: [
      { label: "New Launch", variant: "new" },
      { label: "Wellness Living", variant: "luxury" },
    ],
    meta: [
      { val: "3 BHK", key: "Config" },
      { val: "Low Density", key: "Planning" },
      { val: "Sector 92", key: "Location" },
    ],
    amenities: [
      "Wellness-Themed Residences",
      "Central Green Landscape",
      "Multi-Purpose Halls",
      "Indoor Gaming Zones",
      "Sewage Treatment Plant",
    ],
    rera: "RERA Registered | New Launch",
  },
  {
    id: "m3m-forestia-west",
    developer: "M3M India",
    name: "M3M Forestia West at GIC",
    location: "Sector M9, Gurgaon International City, Manesar",
    webUrl: "https://kmaglobalproperty.in/m3m-forestia-gic/",
    image: "/new-launch/M3M-Forestia.webp",
    alt: "M3M Forestia West GIC Sector M9 Manesar Gurgaon 3 BHK apartments",
    price: "₹2.08 Cr*",
    zone: "manesar",
    budget: "1-3cr",
    badges: [
      { label: "New Launch", variant: "new" },
      { label: "M3M GIC", variant: "luxury" },
    ],
    meta: [
      { val: "3 BHK", key: "Config" },
      { val: "1305-1910 sq.ft", key: "Size Range" },
      { val: "150 Acres", key: "GIC Township" },
    ],
    amenities: [
      "Luxury Clubhouse",
      "Swimming Pool",
      "Jogging Track",
      "Theatre",
      "Smart Home System",
      "Shopping Complex",
    ],
    rera: "RERA: GGM/1030/762/2026/02 | New Launch",
  },
  {
    id: "bptp-gaia-residences",
    developer: "BPTP Limited",
    name: "BPTP Gaia Residences",
    location: "Amstoria, Sector 102, Dwarka Expressway",
    webUrl: "https://kmaglobalproperty.in/bptp-gaia-residences/",
    image: "/new-launch/BPTP-Gaia.webp",
    alt: "BPTP Gaia Residences Amstoria Sector 102 Dwarka Expressway Gurgaon 3 BHK",
    price: "₹4.41 Cr*",
    zone: "dwarka",
    budget: "3-6cr",
    badges: [
      { label: "New Launch", variant: "new" },
      { label: "Amstoria Township", variant: "luxury" },
    ],
    meta: [
      { val: "3 BHK", key: "Config" },
      { val: "2086-2106 sq.ft", key: "Size Range" },
      { val: "531 Homes", key: "3 Towers" },
    ],
    amenities: [
      "Part of BPTP Amstoria Township",
      "High-Rise Living",
      "Landscaped Greens",
      "Clubhouse & Sports Facilities",
    ],
    rera: "RERA: GGM/963/695/2025/66 | Possession: Jul 2032",
  },
  {
    id: "godrej-sora",
    developer: "Godrej Properties — 127+ Years Legacy",
    name: "Godrej Sora",
    location: "Sector 53, Golf Course Road, Gurugram",
    webUrl: "https://kmaglobalproperty.in/godrejsora/",
    image:
      "/new-launch/Godrej-sora.png",
    alt: "Godrej Sora luxury apartments Sector 53 Gurgaon",
    price: "₹9.76 Cr*",
    zone: "golf",
    budget: "6-10cr",
    badges: [
      { label: "Ultra Luxury", variant: "luxury" },
      { label: "🔥 Trending", variant: "hot" },
      { label: "RERA ✓", variant: "rera" },
    ],
    meta: [
      { val: "3 & 4 BHK", key: "Configuration" },
      { val: "3050–4250 sq.ft", key: "Size Range" },
      { val: "3.6 Acres", key: "Project Area" },
      { val: "2032", key: "Possession" },
    ],
    amenities: [
      "Sunken Clubhouse",
      "Swimming Pool",
      "Zen Garden",
      "Library & Cards Room",
      "VRF Air Conditioning",
      "Tree-lined Private Road",
      "Golf Course Road Frontage",
    ],
    rera: "RERA: GGM/976/708/2025/79 | Possession Sept 2032 | Haryanarera.gov.in Verified",
    description:
      "Godrej Sora is an ultra-luxury residential development inspired by Japanese Shibui design philosophy, offering spacious 3 and 4 BHK residences on Golf Course Road. Premium amenities, elegant architecture, and excellent connectivity make it one of Gurugram's most anticipated luxury launches.",
    wide: true,
    featured: true,
  },
  {
    id: "krisumi-waterside",
    developer: "Krisumi Corporation (Krishna Group)",
    name: "Krisumi Waterside Residences Phase 5",
    location: "Sector 36A, Krisumi City, Dwarka Expressway",
    webUrl: "https://kmaglobalproperty.in/krisumi-the-forest/",
    image:
      "/new-launch/Krisumi.webp",
    alt: "Krisumi Waterside Residences Phase 5 Sector 36A Gurgaon",
    price: "₹51 Lakh* (EOI)",
    zone: "dwarka",
    budget: "3-6cr",
    badges: [
      { label: "New Launch", variant: "new" },
      { label: "Indo-Japanese", variant: "luxury" },
    ],
    meta: [
      // { val: "4 LDK+S", key: "Config" },
      { val: "3600–4000 sq.ft", key: "Size Range" },
      { val: "150 Homes", key: "Limited Units" },
    ],
    amenities: [
      "Cascades Club 1.6L sq.ft",
      "Forest Walkways",
      "Mist Ponds",
      "Japanese Zen Gardens",
      "Yoga Decks",
    ],
    rera: "Part of 33.3-Acre Krisumi City Township | New Launch",
  },
  {
    id: "tonino-lamborghini",
    developer: "Signature Global × Tonino Lamborghini (Italy)",
    name: "Tonino Lamborghini Residences",
    location: "Sector 71, Southern Peripheral Road (SPR)",
    webUrl: "https://kmaglobalproperty.in/tonino-lamborghini/",
    image:
      "/new-launch/Tonino.png",
    alt: "Tonino Lamborghini Residences Sector 71 SPR Road Gurgaon branded apartments",
    price: "₹4.80 Cr*",
    zone: "spr",
    budget: "3-6cr",
    badges: [
      { label: "Branded Residence", variant: "luxury" },
      { label: "🔥 Hot", variant: "hot" },
    ],
    meta: [
      { val: "3–4.5 BHK", key: "Config" },
      { val: "2000–3700 sq.ft", key: "Size" },
      { val: "812 Units", key: "5 Towers · 12.4 Acres" },
    ],
    amenities: [
      "Brand-Managed Clubhouse",
      "Infinity Pool",
      "Spa & Sauna",
      "Gaming Arcade",
      "4 Units Per Core",
    ],
    rera: "India's First Lamborghini-Branded Residence | Launched Apr 2026",
  },
  {
    id: "elan-statement",
    developer: "Elan Group",
    name: "Elan The Statement",
    location: "Sector 49, Sohna Road",
    webUrl: "https://kmaglobalproperty.in/elanthestatement/",
    image:
      "/new-launch/Elan.png",
    alt: "Elan The Statement Sector 49 Sohna Road Gurgaon ultra luxury apartments",
    price: "₹9 - 10 Cr*",
    zone: "spr",
    budget: "6-10cr",
    badges: [
      { label: "Ultra Luxury", variant: "luxury" },
      { label: "RERA ✓", variant: "rera" },
    ],
    meta: [
      { val: "4–4.5 BHK", key: "Config" },
      { val: "4300–5500 sq.ft", key: "Size incl. Penthouse" },
      { val: "2029", key: "Possession" },
    ],
    amenities: [
      "1 Lakh sq.ft Clubhouse",
      "Golf Putting Green",
      "Skating Rink",
      "Mini Theatre",
      "Squash & Billiards",
    ],
    rera: "RERA: GGM/1022/754/2025/125 | Possession Oct 2029",
  },
  {
    id: "central-park-bignonia",
    developer: "Central Park Group",
    name: "Central Park — Bignonia Towers",
    location: "Sector 33, Sohna Road",
    webUrl: "https://kmaglobalproperty.in/centralparkdelphine/",
    image:
      "/new-launch/CentralPark.jpg",
    alt: "Central Park Flower Valley Bignonia Towers Sector 33 Sohna Gurgaon",
    price: "8.95 Cr*",
    zone: "spr",
    budget: "1-3cr",
    badges: [
      { label: "New Launch", variant: "new" },
      { label: "RERA ✓", variant: "rera" },
    ],
    meta: [
      // { val: "9,000+", key: "Trees in Township" },
      // { val: "Resort", key: "Living Style" },
      { val: "Golf Access", key: "Feature" },
    ],
    amenities: [
      "Golf Course Access",
      "Swimming Pool",
      "1.2 Lakh sq.ft Clubhouse",
      "Shuttle to HUDA Metro",
    ],
    rera: "Part of Central Park Flower Valley Township | New Launch",
  },
  {
    id: "aipl-riviera",
    developer: "AIPL Lakecity",
    name: "Riviera (AIPL Lakecity)",
    location: "Sector 103, Dwarka Expressway",
    webUrl: "https://kmaglobalproperty.in/aiplriveria/",
    image:
      "/new-launch/riviera.webp",
    alt: "AIPL Riviera Lakecity",
    price: "1.85 - ₹3.50 Cr*",
    zone: "spr",
    budget: "1-3cr",
    badges: [
      { label: "New Launch", variant: "new" },
    ],
    meta: [
      { val: "3 - 4 BHK", key: "Config" },
      { val: "Open Green", key: "View" },
      { val: "IGI Airport access", key: "Feature" },
    ],
    amenities: [
      "Arrival Lounge",
      "Signature Pool",
      "Yoga Zone",
      "Lake Sanctuary",
    ],
    rera: "New Launch",
  },
  {
    id: "yugen-infra",
    developer: "Yugen Infra",
    name: "Yugen Golf City",
    location: "North of Goa • Near Mopa International Airport",
    webUrl: "https://kmaglobalproperty.in/yugen-golf-city-goa/",
    image:
      "/assets/yugen-card.avif",
    alt: "Yugen Golf City",
    price: "₹71 Lakhs",
    zone: "spr",
    budget: "1-3cr",
    badges: [
      { label: "New Launch", variant: "new" },
    ],
    meta: [
      { val: "Studio | 1-2 BHK", key: "Config" },
      { val: "Luxury", key: "View" },
      { val: "Mopa International Airport", key: "Airport" },
    ],
    amenities: [
      "⁠500+ Acres Proposed Township",
    ],
    rera: "New Launch",
  },
];