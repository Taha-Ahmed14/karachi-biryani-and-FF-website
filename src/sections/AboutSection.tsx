"use client";
import { motion } from "framer-motion";
import { Heart, Award, Users, Leaf } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { businessInfo } from "@/config/businessInfo";

const timeline = [
  { year:"1985", title:"The Beginning", desc:"A small daig kitchen in Nazimabad serving authentic biryani to the community." },
  { year:"1995", title:"Fast Food Expansion", desc:"Added a dedicated fast food counter — burgers, broast and sandwiches joined the menu." },
  { year:"2005", title:"Chinese & Pakwan Centre", desc:"Opened the Chinese section and formal Pakwan Centre for weddings & events." },
  { year:"2015", title:"Pizza & Modern Menu", desc:"Launched artisan pizza and modernised the menu with premium ingredients." },
  { year:"2024", title:"Going Digital", desc:"Expanded delivery, launched online ordering and serving 500+ customers daily." },
];

const values = [
  { icon:<Heart className="text-[#C9A84C]" size={22}/>, title:"Made with Love", desc:"Every dish is cooked with the same passion as it was in 1985." },
  { icon:<Award className="text-[#C9A84C]" size={22}/>, title:"Quality First", desc:"Only the finest halal ingredients, freshly sourced daily." },
  { icon:<Users className="text-[#C9A84C]" size={22}/>, title:"Family Values", desc:"We treat every customer as a guest in our own home." },
  { icon:<Leaf className="text-[#C9A84C]" size={22}/>, title:"Fresh Always", desc:"No frozen ingredients — everything cooked fresh to order." },
];

export default function AboutSection() {
  return (
    <section id="about" className="section-padding bg-[#0D0D0D]">
      <div className="container-custom">
        <SectionHeading label="Our Story" title="About" highlight="Us" subtitle={businessInfo.description}/>

        {/* Values */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
          {values.map((v, i) => (
            <motion.div key={v.title} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}}
              viewport={{once:true}} transition={{delay:i*0.1}}
              className="glass-card rounded-xl p-5 text-center group hover-glow transition-all duration-300">
              <div className="flex justify-center mb-3 group-hover:scale-110 transition-transform duration-300">{v.icon}</div>
              <h4 className="text-white font-semibold text-sm mb-2">{v.title}</h4>
              <p className="text-[#9A9A9A] text-xs leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <div className="relative">
          <h3 className="font-display text-2xl font-bold text-center mb-12 text-white">Our <span className="text-gradient-gold">Journey</span></h3>
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-1/2 h-full w-px bg-gradient-to-b from-[#C9A84C]/50 via-[#C9A84C]/20 to-transparent"/>
            <div className="space-y-10">
              {timeline.map((t, i) => (
                <motion.div key={t.year} initial={{opacity:0,x:i%2===0?-30:30}} whileInView={{opacity:1,x:0}}
                  viewport={{once:true}} transition={{delay:0.1,duration:0.6}}
                  className={`flex items-center gap-8 ${i%2===0 ? "flex-row" : "flex-row-reverse"}`}>
                  <div className={`flex-1 ${i%2===0 ? "text-right" : "text-left"}`}>
                    <div className={`glass-card rounded-xl p-5 inline-block max-w-sm ${i%2===0?"ml-auto":"mr-auto"}`}>
                      <p className="text-[#C9A84C] font-bold text-lg mb-1">{t.year}</p>
                      <h4 className="text-white font-semibold mb-1">{t.title}</h4>
                      <p className="text-[#9A9A9A] text-sm leading-relaxed">{t.desc}</p>
                    </div>
                  </div>
                  <div className="w-4 h-4 rounded-full bg-[#C9A84C] shrink-0 ring-4 ring-[#C9A84C]/20 z-10"/>
                  <div className="flex-1"/>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
