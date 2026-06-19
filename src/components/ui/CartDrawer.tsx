"use client";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingCart, Plus, Minus, Trash2, MessageCircle } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { businessInfo } from "@/config/businessInfo";
import { formatPrice } from "@/lib/utils";

export default function CartDrawer() {
  const { items, isOpen, closeCart, changeQty, removeItem, clearCart, totalItems, totalPrice } = useCart();

  // ─── Build WhatsApp Order Message ─────────────────────────────────────────
  const sendToWhatsApp = () => {
    if (items.length === 0) return;

    let msg = "🍽️ *ORDER FROM KARACHI BIRYANI & FAST FOOD*\n";
    msg += "━━━━━━━━━━━━━━━━━━━━\n\n";

    items.forEach((item, idx) => {
      msg += `${idx + 1}. *${item.name}*\n`;
      msg += `   Qty: ${item.quantity} × Rs. ${item.price.toLocaleString(
        "en-PK"
      )} = *Rs. ${(item.price * item.quantity).toLocaleString("en-PK")}*\n\n`;
    });

    msg += "━━━━━━━━━━━━━━━━━━━━\n";
    msg += `🧾 *TOTAL: Rs. ${totalPrice.toLocaleString("en-PK")}*\n\n`;
    msg += "📍 *Delivery Address:* [Please add your full address]\n";
    msg += "📞 *Contact Number:* [Please add your number]\n\n";
    msg += "✅ Please confirm availability and delivery time. Shukriya!";

    const url = `https://wa.me/${businessInfo.contact.whatsapp}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
  };

  return (
    <>
      {/* ─── Backdrop (click to close) ─── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[150] bg-black/75 backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* ─── Cart Drawer Slide Panel ─── */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: isOpen ? 0 : "100%" }}
        transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
        className="fixed top-0 right-0 bottom-0 z-[160] w-full max-w-[420px] bg-[#111] flex flex-col border-l border-[#C9A84C]/15 shadow-2xl"
      >
        {/* ─── HEADER ─── */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#C9A84C]/10 flex-shrink-0">
          <div className="flex items-center gap-2">
            <ShoppingCart size={20} className="text-[#C9A84C]" />
            <h2 className="font-display text-lg font-bold text-white">Your Order</h2>
            {totalItems > 0 && (
              <span className="bg-[#E8751A] text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </div>
          <button
            onClick={closeCart}
            className="text-[#9A9A9A] hover:text-white transition-colors p-1"
          >
            <X size={22} />
          </button>
        </div>

        {/* ─── ITEMS LIST ─── */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            /* Empty State */
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <ShoppingCart size={56} className="text-[#C9A84C]/25" />
              <div>
                <p className="text-white font-semibold text-base mb-1">
                  Cart is empty
                </p>
                <p className="text-[#9A9A9A] text-sm leading-relaxed">
                  Browse the menu and add<br />
                  some delicious items!
                </p>
              </div>
              <button onClick={closeCart} className="gold-btn rounded-full text-xs mt-2">
                Browse Menu
              </button>
            </div>
          ) : (
            <div className="space-y-1">
              {items.map(item => (
                <div
                  key={item.id}
                  className="flex gap-3 py-4 border-b border-white/5 items-start"
                >
                  {/* Image */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
                  />

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-semibold text-sm leading-snug mb-1 pr-2">
                      {item.name}
                    </p>
                    <p className="text-[#C9A84C] text-xs font-bold mb-2">
                      {formatPrice(item.price)} each
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => changeQty(item.id, -1)}
                        className="w-7 h-7 rounded-full border border-[#C9A84C]/30 text-[#C9A84C] flex items-center justify-center hover:bg-[#C9A84C] hover:text-[#080808] transition-all"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="text-white font-bold text-sm w-5 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => changeQty(item.id, 1)}
                        className="w-7 h-7 rounded-full border border-[#C9A84C]/30 text-[#C9A84C] flex items-center justify-center hover:bg-[#C9A84C] hover:text-[#080808] transition-all"
                      >
                        <Plus size={12} />
                      </button>
                      <span className="text-[#C9A84C] font-bold text-sm ml-1">
                        = {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-[#9A9A9A]/40 hover:text-red-400 transition-colors flex-shrink-0 mt-0.5 p-1"
                  >
                    <X size={15} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ─── FOOTER (only when items exist) ─── */}
        <AnimatePresence>
          {items.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="flex-shrink-0 px-5 py-4 border-t border-[#C9A84C]/10 bg-[#0E0E0E]"
            >
              {/* Summary */}
              <div className="flex justify-between text-[#9A9A9A] text-xs mb-1">
                <span>
                  {totalItems} item{totalItems !== 1 ? "s" : ""} in cart
                </span>
                <span>Delivery charges may apply</span>
              </div>

              {/* Total */}
              <div className="flex justify-between items-center py-3 border-t border-b border-[#C9A84C]/10 my-2">
                <span className="text-white font-bold">Total Amount</span>
                <span className="text-[#C9A84C] font-extrabold text-xl">
                  {formatPrice(totalPrice)}
                </span>
              </div>

              {/* WhatsApp Button */}
              <button
                onClick={sendToWhatsApp}
                className="w-full flex items-center justify-center gap-2 py-4 bg-[#25D366] hover:bg-[#20BA5A] text-white font-extrabold text-sm rounded-xl transition-all duration-300 hover:shadow-[0_8px_25px_rgba(37,211,102,0.35)] hover:-translate-y-0.5 mt-3"
              >
                <MessageCircle size={18} />
                Send Order to WhatsApp
              </button>

              {/* Clear Cart Button */}
              <button
                onClick={() => {
                  if (confirm("Clear your entire cart?")) clearCart();
                }}
                className="w-full mt-2 py-2.5 text-[#9A9A9A] text-xs font-medium border border-white/8 rounded-xl hover:border-red-400/40 hover:text-red-400 transition-all"
              >
                <Trash2 size={12} className="inline mr-1" /> Clear Cart
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
