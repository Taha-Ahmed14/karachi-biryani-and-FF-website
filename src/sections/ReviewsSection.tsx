"use client";
import { Star, Quote } from "lucide-react";
import { reviewsData } from "@/data/reviewsData";
import SectionHeading from "@/components/ui/SectionHeading";

export default function ReviewsSection() {
  const doubled = [...reviewsData, ...reviewsData];
  return (
    <section id="reviews" className="section-padding bg-[#0A0A0A] overflow-hidden">
      <div className="container-custom">
        <SectionHeading label="What People Say" title="Customer" highlight="Reviews" subtitle="Thousands of happy customers across Karachi trust us for their meals and events"/>
      </div>
      <div className="relative overflow-hidden mb-4">
        <div className="flex gap-4 animate-marquee">
          {doubled.slice(0,16).map((r,i)=><ReviewCard key={`a-${i}`} review={r}/>)}
        </div>
      </div>
      <div className="relative overflow-hidden">
        <div className="flex gap-4" style={{animation:"marquee 40s linear infinite reverse"}}>
          {doubled.slice(0,16).map((r,i)=><ReviewCard key={`b-${i}`} review={r}/>)}
        </div>
      </div>
    </section>
  );
}

function ReviewCard({ review }: { review: typeof reviewsData[0] }) {
  return (
    <div className="glass-card rounded-2xl p-5 min-w-[300px] max-w-[320px] shrink-0">
      <Quote className="text-[#C9A84C]/30 mb-2" size={20}/>
      <p className="text-[#F5F5F0] text-sm leading-relaxed mb-4 line-clamp-3">&ldquo;{review.review}&rdquo;</p>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-white font-semibold text-sm">{review.name}</p>
          <p className="text-[#9A9A9A] text-xs">{review.location}</p>
        </div>
        <div className="flex gap-0.5">
          {[...Array(review.rating)].map((_,i)=><Star key={i} size={12} className="text-[#C9A84C]" fill="#C9A84C"/>)}
        </div>
      </div>
    </div>
  );
}
