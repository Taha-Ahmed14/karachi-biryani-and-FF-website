"use client";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShoppingCart, Flame, Star, Sparkles, Check } from "lucide-react";
import { menuData } from "@/data/menuData";
import { siteSettings } from "@/config/siteSettings";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import SectionHeading from "@/components/ui/SectionHeading";

export default function MenuSection() {
  const [activeTab, setActiveTab] = useState("biryani");
  const [query, setQuery] = useState("");
  const [addedIds, setAddedIds] = useState<Set<string>>(new Set());
  const { addItem, openCart } = useCart();

  const filtered = useMemo(() => {
    // ✅ FIX: Handle "all" tab to show all items
    let items = activeTab === "all" 
      ? menuData 
      : menuData.filter(i => i.category === activeTab);
    
    // Apply search filter
    if (!query.trim()) return items;
    const q = query.toLowerCase();
    return items.filter(i =>
      i.name.toLowerCase().includes(q) || i.description.toLowerCase().includes(q)
    );
  }, [activeTab, query]);

  const handleAdd = (item: typeof menuData[0]) => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
    });
    // Flash "Added" on button for 1.2s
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
    <section id="menu" className="section-padding bg-[#0A0A0A]">
      <div className="container-custom">
        <SectionHeading
          label="Full Menu"
          title="Explore Our"
          highlight="Menu"
          subtitle="Every dish crafted with authentic recipes and the finest ingredients"
        />

        {/* Search */}
        <div className="relative max-w-md mx-auto mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A9A9A]" size={16} />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search dishes…"
            className="w-full pl-11 pr-4 py-3.5 rounded-full bg-[#1A1A1A] border border-[#C9A84C]/20 text-white placeholder-[#9A9A9A]/60 text-sm focus:outline-none focus:border-[#C9A84C]/50 transition-colors"
          />
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {siteSettings.menuCategories.map(cat => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveTab(cat.id);
                setQuery("");
              }}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 ${
                activeTab === cat.id
                  ? "gold-btn shadow-[0_0_20px_rgba(201,168,76,0.3)]"
                  : "border border-[#C9A84C]/20 text-[#9A9A9A] hover:border-[#C9A84C]/50 hover:text-[#C9A84C]"
              }`}
            >
              {cat.emoji} {cat.label}
              
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filtered.map((item, i) => {
              const isAdded = addedIds.has(item.id);
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="glass-card rounded-2xl overflow-hidden group hover-glow transition-all duration-300 flex flex-col"
                >
                  {/* Image */}
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex gap-2">
                      {item.isPopular && (
                        <span className="bg-[#E8751A] text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 uppercase tracking-wider">
                          <Star size={9} fill="white" /> Popular
                        </span>
                      )}
                      {item.isNew && (
                        <span className="bg-[#C9A84C] text-[#080808] text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 uppercase tracking-wider">
                          <Sparkles size={9} /> New
                        </span>
                      )}
                    </div>

                    {/* Spice */}
                    {item.spiceLevel && (
                      <div className="absolute bottom-3 right-3 flex gap-0.5">
                        {[1, 2, 3].map(l => (
                          <Flame
                            key={l}
                            size={13}
                            className={l <= item.spiceLevel! ? "text-[#E8751A]" : "text-white/20"}
                            fill={l <= item.spiceLevel! ? "#E8751A" : "transparent"}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Body */}
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-start justify-between gap-3 mb-1">
                      <h3 className="font-display text-lg font-bold text-white leading-tight">
                        {item.name}
                      </h3>
                      <span className="font-bold text-[#C9A84C] text-base whitespace-nowrap">
                        {formatPrice(item.price)}
                      </span>
                    </div>
                    {item.weight && (
                      <p className="text-[#C9A84C]/60 text-xs mb-1">{item.weight}</p>
                    )}
                    <p className="text-[#9A9A9A] text-xs leading-relaxed mb-4 line-clamp-2 flex-1">
                      {item.description}
                    </p>

                    {/* Add to Cart button */}
                    <motion.button
                      onClick={() => handleAdd(item)}
                      whileTap={{ scale: 0.97 }}
                      className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-full font-bold text-xs tracking-wider uppercase transition-all duration-300 ${
                        isAdded
                          ? "bg-[#C9A84C]/20 border border-[#C9A84C]/50 text-[#C9A84C]"
                          : "border border-[#C9A84C]/30 text-[#C9A84C] hover:bg-[#C9A84C]/10 hover:border-[#C9A84C]"
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check size={13} /> Added to Cart
                        </>
                      ) : (
                        <>
                          <ShoppingCart size={13} /> Add to Cart
                        </>
                      )}
                    </motion.button>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* No results */}
        {filtered.length === 0 && (
          <div className="text-center py-16 text-[#9A9A9A]">
            <p className="text-4xl mb-3">🔍</p>
            <p className="text-lg font-medium">No dishes found</p>
            <button
              onClick={() => setQuery("")}
              className="mt-3 text-[#C9A84C] text-sm hover:underline"
            >
              Clear search
            </button>
          </div>
        )}

        {/* View Cart CTA */}
        <ViewCartBar onOpen={openCart} />
      </div>
    </section>
  );
}

// Sticky "View Cart" bar at bottom of menu section
function ViewCartBar({ onOpen }: { onOpen: () => void }) {
  const { totalItems, totalPrice } = useCart();
  if (totalItems === 0) return null;
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[90]"
    >
      <button
        onClick={onOpen}
        className="flex items-center gap-3 bg-[#25D366] hover:bg-[#20BA5A] text-white font-bold px-6 py-3.5 rounded-full shadow-[0_8px_30px_rgba(37,211,102,0.4)] transition-all hover:-translate-y-0.5 text-sm"
      >
        <ShoppingCart size={18} />
        <span>
          View Cart ({totalItems} item{totalItems !== 1 ? "s" : ""})
        </span>
        <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs font-extrabold">
          {formatPrice(totalPrice)}
        </span>
      </button>
    </motion.div>
  );
}
