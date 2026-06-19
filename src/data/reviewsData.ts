/**
 * CUSTOMER REVIEWS DATA
 * ======================
 * Add, remove, or update customer reviews here.
 * These appear in the testimonials section.
 */

export interface Review {
  id: string;
  name: string;
  location: string;
  rating: number; // 1-5
  review: string;
  date: string;
  image?: string;
  isVerified?: boolean;
}

export const reviewsData: Review[] = [
  {
    id: "r1",
    name: "Muhammad Ahmed",
    location: "Nazimabad, Karachi",
    rating: 5,
    review:
      "Best biryani in all of Karachi — no exaggeration! The beef biryani here has been my family's Sunday tradition for over 10 years. The spice blend is absolutely perfect.",
    date: "2024-11-10",
    isVerified: true,
  },
  {
    id: "r2",
    name: "Fatima Siddiqui",
    location: "North Karachi",
    rating: 5,
    review:
      "We ordered their Royal Wedding Package for my son's wedding — 400 guests and every single person complimented the food. The mutton karahi was exceptional. Highly recommend!",
    date: "2024-10-28",
    isVerified: true,
  },
  {
    id: "r3",
    name: "Zain ul Abideen",
    location: "Federal B Area",
    rating: 5,
    review:
      "The zinger burger here easily beats any international fast food chain. Fresh, crispy, and packed with flavour. Their loaded fries are dangerously addictive.",
    date: "2024-11-15",
    isVerified: true,
  },
  {
    id: "r4",
    name: "Ayesha Raza",
    location: "Gulberg, Karachi",
    rating: 4,
    review:
      "Had their Chinese chow mein and Manchurian — absolutely loved the Karachi-style twist. The portions are generous and prices are very reasonable. Will definitely order again!",
    date: "2024-11-02",
    isVerified: true,
  },
  {
    id: "r5",
    name: "Bilal Hussain",
    location: "Liaquatabad",
    rating: 5,
    review:
      "Their catering service for my daughter's aqeeqa was flawless. The food arrived hot, was delicious, and the staff was professional. Worth every rupee. Shukria!",
    date: "2024-09-20",
    isVerified: true,
  },
  {
    id: "r6",
    name: "Nadia Khan",
    location: "New Karachi",
    rating: 5,
    review:
      "I moved to Dubai 5 years ago, and whenever I come back to Karachi, this is the first place I visit. The taste hasn't changed one bit — that's the real test of a great restaurant!",
    date: "2024-11-08",
    isVerified: true,
  },
  {
    id: "r7",
    name: "Asif Mehmood",
    location: "Paposh Nagar",
    rating: 5,
    review:
      "Corporate lunch order for our office of 50 people — delivered on time, perfectly packed, and every dish was restaurant quality. Our team is already asking when we can order again.",
    date: "2024-10-15",
    isVerified: true,
  },
  {
    id: "r8",
    name: "Sana Mirza",
    location: "Buffer Zone",
    rating: 4,
    review:
      "The BBQ chicken pizza is different from the usual — you can taste the quality of ingredients. Crispy base, generous toppings and great value. Great addition to the menu!",
    date: "2024-11-20",
    isVerified: true,
  },
  {
    id: "r9",
    name: "Hassan Ali",
    location: "Surjani Town",
    rating: 5,
    review:
      "Family of 8, we order from here every Friday. The Biryani Family Deal is incredible value — the biryani is consistently amazing and delivery is always quick. 5 stars easily!",
    date: "2024-10-30",
    isVerified: true,
  },
  {
    id: "r10",
    name: "Rukhsana Begum",
    location: "Orangi Town",
    rating: 5,
    review:
      "Ordered the chicken shawarma last night — it was absolutely divine. The garlic sauce was perfect. My kids finished it in minutes and immediately asked for more!",
    date: "2024-11-18",
    isVerified: true,
  },
];
