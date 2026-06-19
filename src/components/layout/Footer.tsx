"use client";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, MessageCircle, Facebook, Instagram, Youtube, Music } from "lucide-react";
import { businessInfo } from "@/config/businessInfo";

const quickLinks = [
  { label: "Home", href: "#hero" },
  { label: "Menu", href: "#menu" },
  { label: "Pakwan Centre", href: "#pakwan" },
  { label: "Gallery", href: "#gallery" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const scrollTo = (href: string) => { const el = document.querySelector(href); if(el) el.scrollIntoView({behavior:"smooth"}); };
  return (
    <footer className="bg-[#060606] border-t border-[#C9A84C]/10 pt-16 pb-8">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <h3 className="font-display text-2xl font-bold text-gradient-gold mb-2">KARACHI</h3>
            <p className="text-xs text-[#9A9A9A] tracking-[0.3em] uppercase mb-4">Biryani & Fast Food</p>
            <p className="text-[#9A9A9A] text-sm leading-relaxed">{businessInfo.description}</p>
            <p className="text-[#C9A84C] text-xs mt-4 tracking-wider">{businessInfo.established}</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-5 tracking-wider text-sm uppercase">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map(l => (
                <li key={l.href}>
                  <button onClick={() => scrollTo(l.href)}
                    className="text-[#9A9A9A] hover:text-[#C9A84C] text-sm transition-colors duration-200 flex items-center gap-2 group">
                    <span className="w-4 h-px bg-[#C9A84C]/40 group-hover:w-6 transition-all duration-300"/>
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-5 tracking-wider text-sm uppercase">Contact</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-[#9A9A9A]">
                <MapPin size={15} className="text-[#C9A84C] shrink-0 mt-0.5"/>
                <span>{businessInfo.address.full}</span>
              </li>
              <li className="flex gap-3 text-sm text-[#9A9A9A]">
                <Phone size={15} className="text-[#C9A84C] shrink-0"/>
                <span>{businessInfo.contact.phone}</span>
              </li>
              <li className="flex gap-3 text-sm text-[#9A9A9A]">
                <Clock size={15} className="text-[#C9A84C] shrink-0"/>
                <div>
                  <p>{businessInfo.hours.weekdays.time}</p>
                  <p className="text-xs text-[#9A9A9A]/60">Mon–Fri</p>
                </div>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-5 tracking-wider text-sm uppercase">Follow Us</h4>
            <div className="flex gap-3 mb-6">
              {[
                { icon: <Facebook size={18}/>, href: "https://www.facebook.com/profile.php?id=61584923460052", label:"Facebook" },
                { icon: <Instagram size={18}/>, href: "https://www.instagram.com/tahaahmedvlogs?fbclid=IwY2xjawSif5hleHRuA2FlbQIxMABicmlkETFmV0JLY25adUczeFlrTXRvc3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHoLNdrw986ZN4wP3_lZCfUuGAdEQ2qYJqU1Lbe5Crn3b_gWWYZ7TINnirXTt_aem_Jfa7RGzwP81TyWI48n-fQw", label:"Instagram" },
                { icon: <Youtube size={18}/>, href: "https://www.youtube.com/@tahaahmed2401", label:"YouTube" },
                { icon: <Music size={18}/>, href: "https://www.tiktok.com/@tahaahmedvlogs", label:"TikTok" },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                  className="w-10 h-10 rounded-full border border-[#C9A84C]/30 flex items-center justify-center text-[#9A9A9A] hover:text-[#C9A84C] hover:border-[#C9A84C] transition-all duration-300">
                  {s.icon}
                </a>
              ))}
            </div>
            <a href={`https://wa.me/${businessInfo.contact.whatsapp}`} target="_blank" rel="noopener noreferrer"
              className="gold-btn w-full justify-center rounded-full text-xs">
              <MessageCircle size={14}/> Order on WhatsApp
            </a>
          </div>
        </div>
        <div className="border-t border-[#C9A84C]/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[#9A9A9A] text-xs">&copy; {year} Karachi Biryani & Fast Food. All rights reserved.</p>
          <p className="text-[#9A9A9A] text-xs">Made by Taha Ahmed - Software Engineer</p>
        </div>
      </div>
    </footer>
  );
}
