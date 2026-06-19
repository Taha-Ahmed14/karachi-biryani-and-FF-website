"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Star, Check } from "lucide-react";
import { getPopularItems } from "@/data/menuData";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import SectionHeading from "@/components/ui/SectionHeading";

export default function BestSellersSection() {
  const items = getPopularItems().slice(0, 4);
  const [addedIds, setAddedIds] = useState<Set<string>>(new Set());
  const { addItem } = useCart();

  const handleAdd = (item: (typeof items)[0]) => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
    });
    setAddedIds(prev => new Set(prev).add(item.id));
    setTimeout(() => {
      setAddedIds(prev => {
        const next = new Set(prev);
        next.delete(item.id);
        return next;
      });
    }, 1200);
  };

  return (
    <section id="biryani" className="section-padding bg-[#080808]">
      <div className="container-custom">
        <SectionHeading
          label="Customer Favourites"
          title="Our Best"
          highlight="Sellers"
          subtitle="The dishes Karachi loves most — ordered thousands of times every month"
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {items.map((item, i) => {
            const isAdded = addedIds.has(item.id);
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="glass-card rounded-2xl overflow-hidden flex group hover-glow transition-all duration-300"
              >
                <div className="relative w-40 sm:w-56 shrink-0 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#1A1A1A]/30" />
                </div>
                <div className="p-5 flex flex-col justify-between flex-1">
                  <div>
                    <span className="bg-[#E8751A]/20 text-[#E8751A] text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 w-fit mb-2">
                      <Star size={8} fill="#E8751A" /> Best Seller
                    </span>
                    <h3 className="font-display text-xl font-bold text-white mb-2 leading-tight">
                      {item.name}
                    </h3>
                    <p className="text-[#9A9A9A] text-xs leading-relaxed line-clamp-3">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <span className="font-bold text-[#C9A84C] text-lg">
                      {formatPrice(item.price)}
                    </span>
                    <motion.button
                      onClick={() => handleAdd(item)}
                      whileTap={{ scale: 0.95 }}
                      className={`flex items-center gap-1.5 px-4 py-2.5 rounded-full font-bold text-xs tracking-wider uppercase transition-all ${
                        isAdded
                          ? "bg-[#C9A84C]/20 border border-[#C9A84C]/50 text-[#C9A84C]"
                          : "border border-[#C9A84C]/30 text-[#C9A84C] hover:bg-[#C9A84C]/10 hover:border-[#C9A84C]"
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check size={11} /> Added
                        </>
                      ) : (
                        <>
                          <ShoppingCart size={11} /> Add
                        </>
                      )}
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
