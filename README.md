# Karachi Biryani & Fast Food — Website

Premium restaurant website for Karachi Biryani & Fast Food, Nazimabad No. 1, Karachi.

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📁 Folder Structure

```
src/
├── app/          # Next.js app router (layout + page)
├── sections/     # All page sections (Hero, Menu, Pakwan, etc.)
├── components/
│   ├── layout/   # Header, Footer, Loader
│   └── ui/       # Reusable UI (WhatsAppFloat, SectionHeading)
├── data/         # ALL content lives here
│   ├── menuData.ts       # Complete menu
│   ├── pakwanData.ts     # Catering packages & events
│   ├── reviewsData.ts    # Customer reviews
│   └── galleryData.ts    # Gallery images
├── config/       # Site-wide configuration
│   ├── businessInfo.ts   # Name, address, phone, hours
│   ├── socialLinks.ts    # Social media URLs
│   └── siteSettings.ts   # Delivery areas, currency, features
└── styles/       # Global CSS
```

## ✏️ How to Update Content

### Change Menu Items → `src/data/menuData.ts`
Add/edit items in the `menuData` array. Each item has: `id, name, description, price, image, category, isPopular, isNew, spiceLevel`.

### Change Prices → `src/data/menuData.ts`
Update the `price` field (in PKR) for any item.

### Change WhatsApp Number → `src/config/businessInfo.ts`
Update `contact.whatsapp` (format: `923001234567` — no spaces or dashes).

### Change Phone/Address → `src/config/businessInfo.ts`
Update `contact.phone`, `address.*`.

### Change Business Hours → `src/config/businessInfo.ts`
Update `hours.weekdays.time` and `hours.weekends.time`.

### Change Social Media Links → `src/config/socialLinks.ts`
Update URLs and handles for Facebook, Instagram, YouTube, WhatsApp.

### Change Gallery Images → `src/data/galleryData.ts`
Replace Unsplash URLs with your own image paths (put images in `/public/gallery/`).

### Change Reviews → `src/data/reviewsData.ts`
Add/remove review objects in the `reviewsData` array.

### Change Catering Packages → `src/data/pakwanData.ts`
Edit `cateringPackages` — update `pricePerHead`, `includes`, `name`.

### Change Delivery Areas → `src/config/siteSettings.ts`
Update the `deliveryAreas` array.

## 🖼️ Adding Real Images

1. Put your images in `/public/images/` or `/public/gallery/`
2. Replace Unsplash URLs with `/images/your-image.jpg`
3. Use Next.js `<Image>` component for optimization

## 🚢 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Build for Production
```bash
npm run build
npm start
```

## 🛠️ Tech Stack
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Lenis Smooth Scroll
- Lucide Icons
