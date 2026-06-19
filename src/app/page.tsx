"use client";
import { useEffect } from "react";
import Loader from "@/components/layout/Loader";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";
import HeroSection from "@/sections/HeroSection";
import MarqueeBar from "@/sections/MarqueeBar";
import StatsSection from "@/sections/StatsSection";
import CategoriesSection from "@/sections/CategoriesSection";
import MenuSection from "@/sections/MenuSection";
import BestSellersSection from "@/sections/BestSellersSection";
import PakwanSection from "@/sections/PakwanSection";
import ReviewsSection from "@/sections/ReviewsSection";
import GallerySection from "@/sections/GallerySection";
import DeliverySection from "@/sections/DeliverySection";
import AboutSection from "@/sections/AboutSection";
import SocialSection from "@/sections/SocialSection";
import ContactSection from "@/sections/ContactSection";

export default function Home() {
  useEffect(() => {
    const init = async () => {
      const Lenis = (await import("@studio-freight/lenis")).default;
      const lenis = new Lenis({ duration: 1.2, easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      const raf = (time: number) => { lenis.raf(time); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
      return () => lenis.destroy();
    };
    init();
  }, []);

  return (
    <>
      <Loader />
      <Header />
      <main>
        <HeroSection />
        <MarqueeBar />
        <StatsSection />
        <CategoriesSection />
        <BestSellersSection />
        <MenuSection />
        <PakwanSection />
        <ReviewsSection />
        <GallerySection />
        <DeliverySection />
        <AboutSection />
        <SocialSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
