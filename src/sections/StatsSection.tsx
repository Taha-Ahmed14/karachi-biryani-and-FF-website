"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { businessInfo } from "@/config/businessInfo";
import { Star, Users, ShoppingBag, UtensilsCrossed } from "lucide-react";

const stats = [
  { label:"Years of Service", value:businessInfo.stats.yearsOfService, suffix:"+", icon:<Star className="text-[#C9A84C]" size={28}/> },
  { label:"Happy Customers", value:businessInfo.stats.happyCustomers, suffix:"+", icon:<Users className="text-[#C9A84C]" size={28}/>, format:true },
  { label:"Daily Orders", value:businessInfo.stats.dailyOrders, suffix:"+", icon:<ShoppingBag className="text-[#C9A84C]" size={28}/> },
  { label:"Menu Items", value:businessInfo.stats.menuItems, suffix:"+", icon:<UtensilsCrossed className="text-[#C9A84C]" size={28}/> },
];

function Counter({ value, format }: { value: number; format?: boolean }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = value / 60;
    const timer = setInterval(() => {
      start += step;
      if (start >= value) { setCount(value); clearInterval(timer); } else { setCount(Math.floor(start)); }
    }, 25);
    return () => clearInterval(timer);
  }, [inView, value]);
  const display = format && count >= 1000 ? `${(count/1000).toFixed(0)}K` : count.toLocaleString();
  return <span ref={ref}>{display}</span>;
}

export default function StatsSection() {
  return (
    <section id="stats" className="section-padding bg-[#0D0D0D] border-y border-[#C9A84C]/10">
      <div className="container-custom">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((s, i) => (
            <motion.div key={s.label} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}}
              transition={{delay:i*0.1,duration:0.6}}
              className="glass-card rounded-2xl p-6 lg:p-8 text-center hover-glow transition-all duration-300 group">
              <div className="flex justify-center mb-4 group-hover:scale-110 transition-transform duration-300">{s.icon}</div>
              <p className="font-display text-4xl lg:text-5xl font-bold text-gradient-gold mb-2">
                <Counter value={s.value} format={s.format}/>{s.suffix}
              </p>
              <p className="text-[#9A9A9A] text-sm tracking-wide">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
