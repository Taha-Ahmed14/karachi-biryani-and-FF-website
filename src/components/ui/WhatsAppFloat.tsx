"use client";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { useState } from "react";
import { businessInfo } from "@/config/businessInfo";

export default function WhatsAppFloat() {
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed bottom-6 right-6 z-[150] flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div initial={{opacity:0,y:10,scale:0.9}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:10,scale:0.9}}
            className="glass-card rounded-2xl p-5 w-72 shadow-2xl border border-[#25D366]/20">
            <p className="text-white font-semibold mb-1">Order on WhatsApp 🍚</p>
            <p className="text-[#9A9A9A] text-sm mb-4">Chat with us to place your order or inquire about catering!</p>
            <div className="flex flex-col gap-2">
              <a href={`https://wa.me/${businessInfo.contact.whatsapp}?text=Hello!%20I%20want%20to%20place%20an%20order.`}
                target="_blank" rel="noopener noreferrer"
                className="bg-[#25D366] text-white text-sm font-bold py-2.5 px-4 rounded-full flex items-center gap-2 justify-center hover:bg-[#20BA5A] transition-colors">
                <MessageCircle size={15}/> Start Order
              </a>
              <a href={`https://wa.me/${businessInfo.contact.whatsapp}?text=Hello!%20I%20need%20catering%20info.`}
                target="_blank" rel="noopener noreferrer"
                className="border border-[#25D366]/40 text-[#25D366] text-sm font-medium py-2 px-4 rounded-full flex items-center gap-2 justify-center hover:bg-[#25D366]/10 transition-colors">
                Catering Inquiry
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button onClick={() => setOpen(o=>!o)} whileHover={{scale:1.1}} whileTap={{scale:0.95}}
        className="w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-[0_0_30px_rgba(37,211,102,0.4)] text-white animate-pulse-gold">
        <AnimatePresence mode="wait">
          {open
            ? <motion.div key="x" initial={{rotate:-90,opacity:0}} animate={{rotate:0,opacity:1}} exit={{rotate:90,opacity:0}}><X size={22}/></motion.div>
            : <motion.div key="chat" initial={{rotate:90,opacity:0}} animate={{rotate:0,opacity:1}} exit={{rotate:-90,opacity:0}}><MessageCircle size={22}/></motion.div>
          }
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
