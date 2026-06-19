/**
 * PAKWAN CENTRE / CATERING DATA
 * ==============================
 * Update catering packages, events, and menu items here.
 */

export interface CateringPackage {
  id: string;
  name: string;
  description: string;
  pricePerHead: number;
  minGuests: number;
  includes: string[];
  isPopular?: boolean;
}

export interface CateringEvent {
  id: string;
  icon: string;
  title: string;
  description: string;
  color: string;
}

export const cateringEvents: CateringEvent[] = [
  {
    id: "wedding",
    icon: "💍",
    title: "Wedding Catering",
    description:
      "Complete wedding feast with full daig service, live counters & professional staff",
    color: "from-rose-900/40 to-rose-800/20",
  },
  {
    id: "aqeeqa",
    icon: "🌙",
    title: "Aqeeqa Catering",
    description:
      "Traditional aqeeqa ceremonies with authentic daigs and community-style service",
    color: "from-amber-900/40 to-amber-800/20",
  },
  {
    id: "corporate",
    icon: "🏢",
    title: "Corporate Events",
    description:
      "Professional corporate lunch & dinner setups with customised buffet menus",
    color: "from-blue-900/40 to-blue-800/20",
  },
  {
    id: "family",
    icon: "👨‍👩‍👧‍👦",
    title: "Family Gatherings",
    description:
      "Intimate family daawats with home-style daig cooking and personalised service",
    color: "from-green-900/40 to-green-800/20",
  },
  {
    id: "birthday",
    icon: "🎂",
    title: "Birthday Celebrations",
    description:
      "Special birthday packages with themed decoration, food counters & desserts",
    color: "from-purple-900/40 to-purple-800/20",
  },
];

export const cateringPackages: CateringPackage[] = [
  {
    id: "basic",
    name: "Starter Package",
    description: "Perfect for small intimate gatherings",
    pricePerHead: 850,
    minGuests: 50,
    includes: [
      "Mutton Karahi",
      "Chicken Biryani",
      "Raita & Salad",
      "Naan (unlimited)",
      "Soft Drinks",
    ],
  },
  {
    id: "premium",
    name: "Premium Package",
    description: "Our most popular catering choice",
    pricePerHead: 1200,
    minGuests: 100,
    isPopular: true,
    includes: [
      "Mutton Karahi + Beef Qorma",
      "Chicken & Beef Biryani",
      "Zarda / Kheer",
      "Raita, Salad & Chutney",
      "Naan + Sheermal",
      "Soft Drinks + Juices",
      "Crockery & Setup",
    ],
  },
  {
    id: "royal",
    name: "Royal Wedding Package",
    description: "The ultimate full-service wedding experience",
    pricePerHead: 1800,
    minGuests: 200,
    includes: [
      "Mutton Karahi + Beef Nihari",
      "Qorma + Korma",
      "Chicken Biryani + Beef Biryani",
      "Roast + BBQ Counter",
      "Zarda + Kheer + Firni",
      "Raita, Salads, Chutneys",
      "Naan + Sheermal + Paratha",
      "Soft Drinks + Juices + Sharbat",
      "Premium Crockery & Setup",
      "Decoration Support",
      "Event Coordinator",
    ],
  },
];

export const pakwanMenuItems = [
  { name: "Mutton Karahi", price: 2200, unit: "per kg" },
  { name: "Beef Karahi", price: 1800, unit: "per kg" },
  { name: "Nihari (Beef)", price: 1600, unit: "per kg" },
  { name: "Paye (Beef)", price: 1400, unit: "per kg" },
  { name: "Chicken Qorma", price: 1200, unit: "per kg" },
  { name: "Zarda", price: 800, unit: "per kg" },
  { name: "Kheer", price: 600, unit: "per kg" },
];
