"use client";
import { motion } from "framer-motion";

interface Props {
  label?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  centered?: boolean;
}

export default function SectionHeading({ label, title, highlight, subtitle, centered = true }: Props) {
  return (
    <motion.div initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:0.6}}
      className={`mb-14 ${centered ? "text-center" : ""}`}>
      {label && (
        <p className="text-[#C9A84C] text-xs font-bold tracking-[0.4em] uppercase mb-3">{label}</p>
      )}
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
        {title}{" "}
        {highlight && <span className="text-gradient-gold">{highlight}</span>}
      </h2>
      <div className={`w-16 h-0.5 my-5 bg-gradient-to-r from-[#C9A84C] to-[#E8751A] ${centered ? "mx-auto" : ""}`}/>
      {subtitle && <p className="text-[#9A9A9A] text-base md:text-lg max-w-2xl mx-auto leading-relaxed">{subtitle}</p>}
    </motion.div>
  );
}
