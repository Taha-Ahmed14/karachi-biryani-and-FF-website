"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Users, ChevronRight, Check } from "lucide-react";
import { cateringEvents, cateringPackages } from "@/data/pakwanData";
import { generateCateringWhatsAppUrl, formatPrice } from "@/lib/utils";
import SectionHeading from "@/components/ui/SectionHeading";

const EVENT_TYPES = ["Wedding","Aqeeqa","Corporate Event","Family Gathering","Birthday Party"];

export default function PakwanSection() {
  const [eventType, setEventType] = useState("Wedding");
  const [guests, setGuests] = useState(150);
  
  // 1. Selected package track karne ke liye state (By default index 1 yaani Premium ko select rakha hai)
  const [selectedPkgIndex, setSelectedPkgIndex] = useState(1);

  // 2. Ab automatic bypass khatam, direct selected state se package uthayenge
  const pkg = cateringPackages[selectedPkgIndex];
  const total = pkg.pricePerHead * guests;

  return (
    <section id="pakwan" className="section-padding relative overflow-hidden bg-[#080808]">
      <div className="absolute inset-0 opacity-5 bg-[url('https://images.unsplash.com/photo-1530062845289-9109b2c9c868?w=1600&q=80')] bg-cover bg-center"/>
      <div className="absolute inset-0 bg-gradient-to-b from-[#080808] via-transparent to-[#080808]"/>
      <div className="relative container-custom">
        <SectionHeading label="Pakwan Centre" title="Complete" highlight="Catering Services" subtitle="Full-service event catering — from intimate family daawats to grand weddings with 1000+ guests"/>

        {/* Event Types Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-16">
          {cateringEvents.map((ev, i) => (
            <motion.div key={ev.id} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}}
              viewport={{once:true}} transition={{delay:i*0.08}}
              className={`glass-card rounded-2xl p-5 text-center group hover-glow transition-all duration-300 bg-gradient-to-b ${ev.color}`}>
              <span className="text-4xl block mb-3 group-hover:scale-110 transition-transform duration-300">{ev.icon}</span>
              <h3 className="font-semibold text-white text-sm mb-2 leading-tight">{ev.title}</h3>
              <p className="text-[#9A9A9A] text-xs leading-relaxed">{ev.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Packages (Now Selectable) */}
          <div>
            <h3 className="font-display text-2xl font-bold text-white mb-6">Catering <span className="text-gradient-gold">Packages</span></h3>
            <div className="space-y-4">
              {cateringPackages.map((p, i) => {
                const isSelected = selectedPkgIndex === i;
                return (
                  <motion.div 
                    key={p.id} 
                    initial={{opacity:0,x:-20}} 
                    whileInView={{opacity:1,x:0}}
                    viewport={{once:true}} 
                    transition={{delay:i*0.1}}
                    onClick={() => setSelectedPkgIndex(i)} // Click par index select hoga
                    className={`glass-card rounded-xl p-5 relative cursor-pointer border transition-all duration-300 ${
                      isSelected 
                        ? "border-[#C9A84C] bg-[#121212] shadow-[0_0_25px_rgba(201,168,76,0.15)] scale-[1.01]" 
                        : "border-[#C9A84C]/10 hover:border-[#C9A84C]/40"
                    }`}
                  >
                    {p.isPopular && (
                      <span className="absolute -top-3 left-5 bg-gradient-to-r from-[#C9A84C] to-[#E8C96A] text-[#080808] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">Most Popular</span>
                    )}
                    
                    {/* Visual Checkmark indicator for selected package */}
                    {isSelected && (
                      <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-[#C9A84C] text-[#080808] text-[10px] font-bold px-2 py-0.5 rounded-bl rounded-br uppercase tracking-wider">
                        Selected
                      </div>
                    )}

                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-display text-lg font-bold text-white flex items-center gap-2">
                          {p.name}
                        </h4>
                        <p className="text-[#9A9A9A] text-xs">{p.description}</p>
                      </div>
                      <div className="text-right shrink-0 ml-4">
                        <p className="text-[#C9A84C] font-bold text-lg">{formatPrice(p.pricePerHead)}</p>
                        <p className="text-[#9A9A9A] text-xs">per head</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-1">
                      {p.includes.map(item => (
                        <div key={item} className="flex items-center gap-1.5 text-[#9A9A9A] text-xs">
                          <Check size={11} className="text-[#C9A84C] shrink-0"/>{item}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Estimator */}
          <motion.div initial={{opacity:0,x:20}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{duration:0.6}}
            className="glass-card rounded-2xl p-7 border border-[#C9A84C]/20">
            <h3 className="font-display text-2xl font-bold text-white mb-6">Event <span className="text-gradient-gold">Estimator</span></h3>
            
            <div className="space-y-5 mb-6">
              <div>
                <label className="text-[#9A9A9A] text-xs font-semibold uppercase tracking-wider mb-2 block">Event Type</label>
                <div className="flex flex-wrap gap-2">
                  {EVENT_TYPES.map(type => (
                    <button key={type} onClick={() => setEventType(type)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${eventType===type ? "bg-[#C9A84C] text-[#080808] font-bold" : "border border-[#C9A84C]/20 text-[#9A9A9A] hover:border-[#C9A84C]/50"}`}>
                      {type}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-[#9A9A9A] text-xs font-semibold uppercase tracking-wider">Guest Count</label>
                  <span className="text-[#C9A84C] font-bold text-lg flex items-center gap-1"><Users size={16}/>{guests}</span>
                </div>
                <input type="range" min={50} max={1000} step={10} value={guests} onChange={e=>setGuests(Number(e.target.value))}
                  className="w-full accent-[#C9A84C] h-2 rounded-full cursor-pointer"/>
                <div className="flex justify-between text-[#9A9A9A] text-xs mt-1"><span>50</span><span>1000+</span></div>
              </div>
            </div>

            {/* Price Box according to selected package */}
            <div className="bg-[#0D0D0D] rounded-xl p-5 mb-5 border border-[#C9A84C]/10">
              <p className="text-[#9A9A9A] text-xs mb-3 uppercase tracking-wider">Calculation Details</p>
              <h4 className="font-display text-xl font-bold text-white mb-1">{pkg.name}</h4>
              <p className="text-[#9A9A9A] text-xs mb-3">{pkg.description}</p>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-[#9A9A9A] text-xs">{formatPrice(pkg.pricePerHead)}/head × {guests} guests</p>
                  <p className="text-[#C9A84C] font-bold text-2xl mt-1">Est. {formatPrice(total)}</p>
                </div>
                <ChevronRight className="text-[#C9A84C]" size={24}/>
              </div>
            </div>

            <a href={generateCateringWhatsAppUrl(`${eventType} (${pkg.name})`, guests)} target="_blank" rel="noopener noreferrer"
              className="gold-btn w-full justify-center rounded-full">
              <MessageCircle size={16}/> Inquire on WhatsApp
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}