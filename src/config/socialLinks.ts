/**
 * SOCIAL MEDIA LINKS CONFIG
 * ==========================
 * Update your social media URLs here.
 * Used in header, footer, and social section.
 */

export const socialLinks = {
  // ⚠️ UPDATE YOUR SOCIAL MEDIA LINKS HERE
  facebook: {
    url: "https://www.facebook.com/profile.php?id=61584923460052",
    label: "Facebook",
    handle: "@karachibiryani",
  },
  instagram: {
    url: "https://www.instagram.com/tahaahmedvlogs?fbclid=IwY2xjawSif5hleHRuA2FlbQIxMABicmlkETFmV0JLY25adUczeFlrTXRvc3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHoLNdrw986ZN4wP3_lZCfUuGAdEQ2qYJqU1Lbe5Crn3b_gWWYZ7TINnirXTt_aem_Jfa7RGzwP81TyWI48n-fQw",
    label: "Instagram",
    handle: "@karachibiryani",
  },
  youtube: {
    url: "https://www.youtube.com/@tahaahmed2401",
    label: "YouTube",
    handle: "Karachi Biryani Official",
  },
  whatsapp: {
    // ⚠️ UPDATE YOUR WHATSAPP NUMBER HERE
    url: "https://wa.me/923336506507",
    label: "WhatsApp",
    handle: "+92-333-6506507",
  },
  tiktok: {
    url: "https://www.tiktok.com/@tahaahmedvlogs",
    label: "TikTok",
    handle: "@karachibiryani",
  },
};

export type SocialPlatform = keyof typeof socialLinks;
