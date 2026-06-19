/**
 * SITE SETTINGS CONFIG
 * =====================
 * Global site configuration and feature flags.
 */

export const siteSettings = {
  // Site URL (used for SEO/OG tags)
  siteUrl: "https://karachibiryani.pk",

  // ⚠️ WHATSAPP ORDER MESSAGE — Customize the default order message
  whatsappOrderMessage: "Hello! I'd like to place an order from your menu.",
  whatsappCateringMessage:
    "Hello! I'm interested in your catering services. Please provide more details.",

  // Image placeholder service (used until real images are added)
  // Replace with your actual image paths in /public/
  imagePlaceholder: "https://images.unsplash.com",

  // Delivery areas
  deliveryAreas: [
    "Nazimabad",
    "North Nazimabad",
    "Liaquatabad",
    "New Karachi",
    "Gulberg",
    "Paposh Nagar",
    "Federal B Area",
    "Buffer Zone",
    "Surjani Town",
    "Orangi Town",
    "Korangi",
    "Shah Faisal Colony",
  ],

  // Menu categories (used for filtering)
  menuCategories: [
    { id: "all", label: "All Items", emoji: "🍽️" },
    { id: "biryani", label: "Biryani", emoji: "🍚" },
    { id: "fastfood", label: "Fast Food", emoji: "🍔" },
    { id: "chinese", label: "Chinese", emoji: "🍜" },
    { id: "pizza", label: "Pizza", emoji: "🍕" },
  ],

  // Currency
  currency: "Rs.",
  currencySymbol: "₨",

  // Feature flags
  features: {
    showOnlineOrder: true,
    showCatering: true,
    showGallery: true,
    showReviews: true,
    showDeliveryAreas: true,
    showTimeline: true,
  },
};
