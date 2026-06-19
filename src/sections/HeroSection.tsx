"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronDown, MessageCircle, UtensilsCrossed } from "lucide-react";
import { businessInfo } from "@/config/businessInfo";

const CATEGORIES = ["Biryani","Fast Food","Chinese","Pizza","Pakwan Centre"];

export default function HeroSection() {
  const [isClient, setIsClient] = useState(false);

  // ✅ YE ADD KAR
  useEffect(() => {
    setIsClient(true);
  }, []);

  const scrollTo = (id: string) => { const el = document.getElementById(id); if(el) el.scrollIntoView({behavior:"smooth"}); };
  
  return (
    // ✅ suppressHydrationWarning ADD KAR
    <section id="hero" suppressHydrationWarning className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Cinematic background */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=1600&q=85')] bg-cover bg-center bg-no-repeat">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-[#080808]"/>
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40"/>
      </div>

      {/* Floating particles - only render on client */}
      {isClient && [...Array(8)].map((_,i) => (
        <motion.div key={i} className="absolute rounded-full bg-[#C9A84C]/10"
          style={{ width:Math.random()*100+30, height:Math.random()*100+30, left:`${Math.random()*100}%`, top:`${Math.random()*100}%` }}
          animate={{ y:[-20,20,-20], opacity:[0.1,0.3,0.1] }}
          transition={{ duration:4+i, repeat:Infinity, delay:i*0.5 }}/>
      ))}

      {/* Content */}
      <div className="relative z-10 container-custom text-center">
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.3,duration:0.7}}>
          <p className="text-[#C9A84C] text-xs font-bold tracking-[0.5em] uppercase mb-6">{businessInfo.established} — Nazimabad, Karachi</p>
        </motion.div>

        <motion.h1 initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} transition={{delay:0.5,duration:0.8}}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-4 leading-tight">
          <span className="text-gradient-gold">{businessInfo.tagline}</span>
        </motion.h1>

        <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.8,duration:0.6}}
          className="text-[#9A9A9A] text-lg sm:text-xl mb-4 tracking-wider">
          {businessInfo.subTagline}
        </motion.p>

        <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.1,duration:0.6}}
          className="text-[#F5F5F0]/70 text-sm max-w-lg mx-auto mb-10 leading-relaxed">
          {businessInfo.shortDescription}
        </motion.p>

        {/* Category pills */}
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:1.2,duration:0.6}}
          className="flex flex-wrap justify-center gap-2 mb-10">
          {CATEGORIES.map((cat,i)=>(
            <motion.span key={cat} initial={{opacity:0,scale:0.8}} animate={{opacity:1,scale:1}} transition={{delay:1.3+i*0.1}}
              className="px-4 py-1.5 rounded-full text-xs font-medium border border-[#C9A84C]/30 text-[#C9A84C] bg-[#C9A84C]/5 tracking-wider">
              {cat}
            </motion.span>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:1.4,duration:0.6}}
          className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href={`https://wa.me/${businessInfo.contact.whatsapp}`} target="_blank" rel="noopener noreferrer"
            className="gold-btn rounded-full text-sm shadow-[0_0_40px_rgba(201,168,76,0.3)]">
            <MessageCircle size={16}/> Order Now on WhatsApp
          </a>
          <button onClick={() => scrollTo("menu")} className="outline-btn rounded-full text-sm">
            <UtensilsCrossed size={16}/> Explore Menu
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button onClick={() => scrollTo("stats")} animate={{y:[0,10,0]}} transition={{duration:2,repeat:Infinity}}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#C9A84C]/60 hover:text-[#C9A84C] transition-colors">
        <ChevronDown size={30}/>
      </motion.button>
    </section>
  );
}