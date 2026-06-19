"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader() {
  const [visible, setVisible] = useState(true);
  useEffect(() => { const t = setTimeout(() => setVisible(false), 2500); return () => clearTimeout(t); }, []);
  return (
    <AnimatePresence>
      {visible && (
        <motion.div initial={{opacity:1}} exit={{opacity:0,transition:{duration:0.8,ease:"easeInOut"}}}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#080808]">
          <motion.div initial={{scale:0.6,opacity:0}} animate={{scale:1,opacity:1}} transition={{duration:0.6,ease:"easeOut"}}
            className="flex flex-col items-center gap-6">
            <div className="relative w-20 h-20">
              <motion.div animate={{rotate:360}} transition={{duration:2,repeat:Infinity,ease:"linear"}}
                className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#C9A84C]" />
              <motion.div animate={{rotate:-360}} transition={{duration:3,repeat:Infinity,ease:"linear"}}
                className="absolute inset-2 rounded-full border-2 border-transparent border-t-[#E8751A]" />
              <div className="absolute inset-0 flex items-center justify-center text-2xl">🍚</div>
            </div>
            <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:0.4}}
              className="text-center">
              <h1 className="font-display text-2xl font-bold text-gradient-gold tracking-widest">KARACHI BIRYANI AND FAST FOOD</h1>
              <p className="text-[#9A9A9A] text-xs tracking-[0.3em] mt-1 uppercase">Loading...</p>
            </motion.div>
            <div className="flex gap-1.5">
              {[0,1,2].map(i=>(
                <motion.div key={i} animate={{opacity:[0.3,1,0.3],scaleY:[0.5,1,0.5]}} transition={{duration:1,repeat:Infinity,delay:i*0.2}}
                  className="w-1 h-5 rounded-full bg-[#C9A84C]" />
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
