"use client";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, MessageCircle, Mail } from "lucide-react";
import { businessInfo } from "@/config/businessInfo";
import SectionHeading from "@/components/ui/SectionHeading";

export default function ContactSection() {
  return (
    <section id="contact" className="section-padding bg-[#080808]">
      <div className="container-custom">
        <SectionHeading label="Find Us" title="Get In" highlight="Touch" subtitle="Visit us, call us or order on WhatsApp — we're always here for you"/>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Info */}
          <div className="space-y-5">
            {[
              { icon:<MapPin className="text-[#C9A84C]" size={20}/>, label:"Address", value:businessInfo.address.full },
              { icon:<Phone className="text-[#C9A84C]" size={20}/>, label:"Phone", value:businessInfo.contact.phone },
              { icon:<MessageCircle className="text-[#C9A84C]" size={20}/>, label:"WhatsApp", value:businessInfo.contact.mobile },
              { icon:<Mail className="text-[#C9A84C]" size={20}/>, label:"Email", value:businessInfo.contact.email },
              { icon:<Clock className="text-[#C9A84C]" size={20}/>, label:"Hours", value:`${businessInfo.hours.weekdays.time} (Mon–Fri) · ${businessInfo.hours.weekends.time} (Sat–Sun)` },
            ].map(item=>(
              <motion.div key={item.label} initial={{opacity:0,x:-20}} whileInView={{opacity:1,x:0}}
                viewport={{once:true}} className="glass-card rounded-xl p-5 flex gap-4">
                <div className="shrink-0 mt-0.5">{item.icon}</div>
                <div>
                  <p className="text-[#9A9A9A] text-xs font-semibold uppercase tracking-wider mb-1">{item.label}</p>
                  <p className="text-white text-sm">{item.value}</p>
                </div>
              </motion.div>
            ))}
            <a href={`https://wa.me/${businessInfo.contact.whatsapp}`} target="_blank" rel="noopener noreferrer"
              className="gold-btn w-full justify-center rounded-full mt-4 block text-center">
              <MessageCircle size={16}/> Chat on WhatsApp
            </a>
          </div>

          {/* Map */}
          <motion.div initial={{opacity:0,x:20}} whileInView={{opacity:1,x:0}} viewport={{once:true}}
            className="glass-card rounded-2xl overflow-hidden min-h-[400px] border border-[#C9A84C]/10">
            <div className="w-full h-full min-h-[400px] relative bg-[#1A1A1A] flex items-center justify-center">
              <iframe
                src={businessInfo.address.mapEmbedUrl}
                width="100%" height="400"
                style={{border:0,filter:"invert(90%) hue-rotate(180deg)"}}
                allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                title="Karachi Biryani Location"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
