/**
 * GALLERY DATA
 * =============
 * Update gallery images here.
 * Replace Unsplash URLs with your actual image paths: /gallery/your-image.jpg
 */

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: "food" | "restaurant" | "catering" | "team";
  width: number;
  height: number;
  span?: "tall" | "wide" | "normal";
}

export const galleryData: GalleryImage[] = [
  {
    id: "g1",
    src: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&q=85",
    alt: "Karachi Special Biryani",
    category: "food",
    width: 800,
    height: 600,
    span: "wide",
  },
  {
    id: "g2",
    src: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=85",
    alt: "Zinger Burger",
    category: "food",
    width: 600,
    height: 800,
    span: "tall",
  },
  {
    id: "g3",
    src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=85",
    alt: "BBQ Chicken Pizza",
    category: "food",
    width: 600,
    height: 600,
    span: "normal",
  },
  {
    id: "g4",
    src: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&q=85",
    alt: "Chow Mein",
    category: "food",
    width: 800,
    height: 600,
    span: "normal",
  },
  {
    id: "g5",
    src: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600&q=85",
    alt: "Chicken Biryani",
    category: "food",
    width: 600,
    height: 800,
    span: "tall",
  },
  {
    id: "g6",
    src: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600&q=85",
    alt: "Shawarma",
    category: "food",
    width: 600,
    height: 600,
    span: "normal",
  },
  {
    id: "g7",
    src: "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=800&q=85",
    alt: "Loaded Fries",
    category: "food",
    width: 800,
    height: 600,
    span: "wide",
  },
  {
    id: "g8",
    src: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&q=85",
    alt: "Special Fried Rice",
    category: "food",
    width: 600,
    height: 600,
    span: "normal",
  },
  {
    id: "g9",
    src: "https://images.unsplash.com/photo-1630851840633-f96999247032?w=600&q=85",
    alt: "Mutton Biryani",
    category: "food",
    width: 600,
    height: 800,
    span: "tall",
  },
  {
    id: "g10",
    src: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&q=85",
    alt: "Hot & Sour Soup",
    category: "food",
    width: 800,
    height: 600,
    span: "normal",
  },
  {
    id: "g11",
    src: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=85",
    alt: "Beef Tikka Pizza",
    category: "food",
    width: 600,
    height: 600,
    span: "normal",
  },
  {
    id: "g12",
    src: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&q=85",
    alt: "Prawn Biryani",
    category: "food",
    width: 800,
    height: 600,
    span: "wide",
  },
];
