"use client";
export default function MarqueeBar() {
  const items = ["🍚 Karachi Special Biryani","🍔 Zinger Burger","🍜 Chow Mein","🍕 BBQ Chicken Pizza","🍖 Catering Service","🥡 Manchurian Chicken","And Much More.."];
  const doubled = [...items, ...items];
  return (
    <div className="bg-[#C9A84C] py-3 overflow-hidden">
      <div className="flex gap-8 animate-marquee whitespace-nowrap">
        {doubled.map((item,i)=>(
          <span key={i} className="text-[#080808] font-bold text-sm tracking-widest uppercase shrink-0">{item} <span className="mx-2 opacity-40">·</span></span>
        ))}
      </div>
    </div>
  );
}
