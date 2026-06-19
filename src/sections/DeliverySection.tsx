"use client";
import { motion } from "framer-motion";
import { MapPin, Bike, Clock } from "lucide-react";
import { siteSettings } from "@/config/siteSettings";
import SectionHeading from "@/components/ui/SectionHeading";

export default function DeliverySection() {
  return (
    <section id="delivery" className="section-padding bg-[#080808]">
      <div className="container-custom">
        <SectionHeading label="Delivery" title="We Deliver" highlight="To Your Door" subtitle="Fast, hot and fresh delivery across Karachi — your biryani arrives just as it left our kitchen"/>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {[
            { icon:<Bike className="text-[#C9A84C]" size={28}/>, title:"Fast Delivery", desc:"Average 30-45 min delivery to most areas" },
            { icon:<Clock className="text-[#C9A84C]" size={28}/>, title:"Open Late", desc:"Delivering until 2am on weekdays, 3am weekends" },
            { icon:<MapPin className="text-[#C9A84C]" size={28}/>, title:"Wide Coverage", desc:`Covering ${siteSettings.deliveryAreas.length}+ areas across Karachi` },
          ].map((f,i)=>(
            <motion.div key={f.title} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.1}}
              className="glass-card rounded-2xl p-6 text-center hover-glow transition-all duration-300">
              <div className="flex justify-center mb-4">{f.icon}</div>
              <h3 className="text-white font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-[#9A9A9A] text-sm">{f.desc}</p>
            </motion.div>
          ))}
        </div>
        <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="glass-card rounded-2xl p-8">
          <h3 className="text-white font-bold text-xl mb-6 text-center">Delivery <span className="text-gradient-gold">Areas</span></h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {siteSettings.deliveryAreas.map(area=>(
              <div key={area} className="flex items-center gap-2 text-[#9A9A9A] text-sm">
                <MapPin size={12} className="text-[#C9A84C] shrink-0"/>{area}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
