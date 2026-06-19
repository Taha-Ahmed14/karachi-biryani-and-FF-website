"use client";
import { motion } from "framer-motion";
import { Facebook, Instagram, Youtube, MessageCircle, Music } from "lucide-react";
import { socialLinks } from "@/config/socialLinks";
import SectionHeading from "@/components/ui/SectionHeading";

const socials = [
  { key:"facebook", icon:<Facebook size={28}/>, color:"#1877F2", bg:"bg-[#1877F2]/10 border-[#1877F2]/20", label:"Facebook", handle:socialLinks.facebook.handle, url:socialLinks.facebook.url },
  { key:"instagram", icon:<Instagram size={28}/>, color:"#E4405F", bg:"bg-[#E4405F]/10 border-[#E4405F]/20", label:"Instagram", handle:socialLinks.instagram.handle, url:socialLinks.instagram.url },
  { key:"youtube", icon:<Youtube size={28}/>, color:"#FF0000", bg:"bg-[#FF0000]/10 border-[#FF0000]/20", label:"YouTube", handle:socialLinks.youtube.handle, url:socialLinks.youtube.url },
  { key:"whatsapp", icon:<MessageCircle size={28}/>, color:"#25D366", bg:"bg-[#25D366]/10 border-[#25D366]/20", label:"WhatsApp", handle:socialLinks.whatsapp.handle, url:socialLinks.whatsapp.url },
  { key:"tiktok", icon:<Music size={28}/>, color:"#ffffff", bg:"bg-black/10 border-white/20", label:"TikTok", handle:socialLinks.tiktok.handle, url:socialLinks.tiktok.url },
];

export default function SocialSection() {
  return (
    <section id="social" className="section-padding bg-[#0A0A0A]">
      <div className="container-custom">
        <SectionHeading label="Stay Connected" title="Follow Us" highlight="Online" subtitle="Join our community for daily food updates, offers and behind-the-scenes content"/>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {socials.map((s, i) => (
            <motion.a key={s.key} href={s.url} target="_blank" rel="noopener noreferrer"
              initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.1}}
              whileHover={{y:-5,scale:1.02}} className={`glass-card ${s.bg} border rounded-2xl p-6 text-center transition-all duration-300 group`}>
              <div className="flex justify-center mb-4 group-hover:scale-110 transition-transform duration-300" style={{color:s.color}}>{s.icon}</div>
              <h3 className="text-white font-bold mb-1">{s.label}</h3>
              <p className="text-[#9A9A9A] text-xs">{s.handle}</p>
              <div className="mt-4 text-xs font-semibold tracking-wider" style={{color:s.color}}>Follow Us →</div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
