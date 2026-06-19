import type { Metadata } from "next";
import "@/styles/globals.css";
import { businessInfo } from "@/config/businessInfo";
import { CartProvider } from "@/context/CartContext";
import CartDrawer from "@/components/ui/CartDrawer";

export const metadata: Metadata = {
  title: businessInfo.metaTitle,
  description: businessInfo.metaDescription,
  keywords: businessInfo.keywords,
  openGraph: {
    title: businessInfo.metaTitle,
    description: businessInfo.metaDescription,
    url: "https://karachibiryani.pk",
    siteName: businessInfo.name,
    locale: "en_PK",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#080808] text-[#F5F5F0] overflow-x-hidden">
        <CartProvider>
          {children}
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
