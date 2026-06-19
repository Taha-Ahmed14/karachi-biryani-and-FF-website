"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";

const categories = [
  { id:"biryani", emoji:"🍚", title:"Biryani", subtitle:"The Crown Jewel", description:"Legendary slow-cooked biryani with fragrant basmati & hand-picked spices", image:"https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80", color:"from-amber-900/60 to-amber-700/20", href:"#menu" },
  { id:"fastfood", emoji:"🍔", title:"Fast Food", subtitle:"Modern Cravings", description:"Crispy burgers, loaded fries, wraps & shawarma bursting with bold flavour", image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80", color:"from-orange-900/60 to-orange-700/20", href:"#menu" },
  { id:"chinese", emoji:"🍜", title:"Chinese", subtitle:"Eastern Fusion", description:"Karachi-style Chinese — chow mein, fried rice, Manchurian & soups", image:"https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&q=80", color:"from-red-900/60 to-red-700/20", href:"#menu" },
  { id:"pizza", emoji:"🍕", title:"Pizza", subtitle:"Wood-Fired Perfection", description:"Hand-tossed artisan pizzas with premium toppings & signature sauces", image:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80", color:"from-yellow-900/60 to-yellow-700/20", href:"#menu" },
];

export default function CategoriesSection() {
  const scrollTo = (href: string) => { const el = document.querySelector(href); if(el) el.scrollIntoView({behavior:"smooth"}); };
  return (
    <section id="categories" className="section-padding bg-[#080808]">
      <div className="container-custom">
        <SectionHeading label="What We Serve" title="Our Food" highlight="Categories" subtitle="Four legendary cuisines, one destination — crafted with passion since 1985"/>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map((cat, i) => (
            <motion.button key={cat.id} onClick={() => scrollTo(cat.href)} initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}}
              viewport={{once:true}} transition={{delay:i*0.1,duration:0.6}}
              className="relative group rounded-2xl overflow-hidden aspect-[3/4] text-left cursor-pointer">
              <img src={cat.image} alt={cat.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"/>
              <div className={`absolute inset-0 bg-gradient-to-t ${cat.color} via-black/40 to-transparent group-hover:opacity-90 transition-opacity`}/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"/>
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <span className="text-3xl mb-2 group-hover:scale-125 transition-transform duration-300 inline-block">{cat.emoji}</span>
                <p className="text-[#C9A84C] text-xs font-bold tracking-[0.3em] uppercase mb-1">{cat.subtitle}</p>
                <h3 className="font-display text-2xl font-bold text-white mb-2">{cat.title}</h3>
                <p className="text-[#9A9A9A] text-xs leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">{cat.description}</p>
                <div className="mt-3 w-8 h-0.5 bg-[#C9A84C] group-hover:w-16 transition-all duration-300"/>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
