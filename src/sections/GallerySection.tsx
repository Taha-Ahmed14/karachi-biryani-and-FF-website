"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import { galleryData } from "@/data/galleryData";
import SectionHeading from "@/components/ui/SectionHeading";

export default function GallerySection() {
  const [selected, setSelected] = useState<typeof galleryData[0] | null>(null);
  return (
    <section id="gallery" className="section-padding bg-[#080808]">
      <div className="container-custom">
        <SectionHeading label="Food Gallery" title="Visual" highlight="Feast" subtitle="Every dish tells a story — a celebration of flavour, colour and craftsmanship"/>
        <div className="columns-2 sm:columns-3 lg:columns-4 gap-3 space-y-3">
          {galleryData.map((img, i) => (
            <motion.div key={img.id} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}}
              viewport={{once:true}} transition={{delay:i*0.05}} onClick={() => setSelected(img)}
              className="relative break-inside-avoid rounded-xl overflow-hidden cursor-zoom-in group">
              <img src={img.src} alt={img.alt} className="w-full object-cover transition-transform duration-500 group-hover:scale-105"/>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" size={28}/>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
            className="fixed inset-0 z-[300] bg-black/95 flex items-center justify-center p-4"
            onClick={() => setSelected(null)}>
            <button className="absolute top-6 right-6 text-white/70 hover:text-white"><X size={32}/></button>
            <motion.img initial={{scale:0.8,opacity:0}} animate={{scale:1,opacity:1}} exit={{scale:0.8,opacity:0}}
              src={selected.src} alt={selected.alt} className="max-w-full max-h-[90vh] rounded-2xl object-contain shadow-2xl"
              onClick={e=>e.stopPropagation()}/>
            <p className="absolute bottom-6 text-[#C9A84C] text-sm tracking-wider">{selected.alt}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
