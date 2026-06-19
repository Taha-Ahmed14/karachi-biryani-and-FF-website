"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingCart } from "lucide-react";
import { businessInfo } from "@/config/businessInfo";
import { useCart } from "@/context/CartContext";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Menu", href: "#menu" },
  { label: "Biryani", href: "#biryani" },
  { label: "Pakwan Centre", href: "#pakwan" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalItems, openCart } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          scrolled
            ? "bg-[#080808]/95 backdrop-blur-md border-b border-[#C9A84C]/10 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="container-custom flex items-center justify-between">
          {/* Logo */}
          <button onClick={() => scrollTo("#hero")} className="flex flex-col leading-none">
            <span className="font-display text-xl font-bold text-gradient-gold tracking-wider">
              KARACHI
            </span>
            <span className="text-[10px] text-[#9A9A9A] tracking-[0.4em] uppercase">
              Biryani & Fast Food
            </span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map(l => (
              <button
                key={l.href}
                onClick={() => scrollTo(l.href)}
                className="text-[#9A9A9A] hover:text-[#C9A84C] text-sm font-medium tracking-wide transition-colors duration-200"
              >
                {l.label}
              </button>
            ))}
          </nav>

          {/* Desktop Right: Cart + Order Now */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Cart Button */}
            <button
              onClick={openCart}
              className="relative flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#C9A84C]/30 text-[#C9A84C] hover:border-[#C9A84C] hover:bg-[#C9A84C]/10 transition-all duration-300"
            >
              <ShoppingCart size={16} />
              <span className="text-sm font-semibold">Cart</span>
              {/* Badge */}
              {totalItems > 0 && (
                <motion.span
                  key={totalItems}
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1.5 -right-1.5 bg-[#E8751A] text-white text-[10px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center"
                >
                  {totalItems}
                </motion.span>
              )}
            </button>

            {/* Order Now */}
            <a
              href={`https://wa.me/${businessInfo.contact.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="gold-btn rounded-full text-xs gap-1.5"
            >
              Order Now
            </a>
          </div>

          {/* Mobile: Cart + Hamburger */}
          <div className="flex items-center gap-2 lg:hidden">
            <button onClick={openCart} className="relative text-[#C9A84C] p-2">
              <ShoppingCart size={22} />
              {totalItems > 0 && (
                <span className="absolute top-0.5 right-0.5 bg-[#E8751A] text-white text-[9px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
            <button onClick={() => setMobileOpen(true)} className="text-[#C9A84C] p-2">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.35 }}
            className="fixed inset-0 z-[200] bg-[#0D0D0D] flex flex-col p-8"
          >
            <div className="flex items-center justify-between mb-12">
              <span className="font-display text-xl font-bold text-gradient-gold">
                KARACHI BIRYANI
              </span>
              <button onClick={() => setMobileOpen(false)} className="text-[#C9A84C]">
                <X size={28} />
              </button>
            </div>
            <nav className="flex flex-col gap-6">
              {navLinks.map((l, i) => (
                <motion.button
                  key={l.href}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  onClick={() => scrollTo(l.href)}
                  className="text-left font-display text-3xl font-bold text-white hover:text-[#C9A84C] transition-colors"
                >
                  {l.label}
                </motion.button>
              ))}
            </nav>
            <div className="mt-auto flex flex-col gap-3">
              <button
                onClick={() => {
                  setMobileOpen(false);
                  openCart();
                }}
                className="outline-btn w-full justify-center rounded-full"
              >
                <ShoppingCart size={16} /> View Cart {totalItems > 0 && `(${totalItems})`}
              </button>
              <a
                href={`https://wa.me/${businessInfo.contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="gold-btn w-full justify-center rounded-full"
              >
                Order on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
