"use client";

import Image from "next/image";
import { Star, Clock, ShoppingBag, DollarSign, Mail } from "lucide-react";

export default function ReviewDetailsCard({ review }) {
  const renderStars = (rating) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star 
            key={star} 
            size={18} 
            className={star <= rating ? "fill-amber-400 text-amber-400" : "fill-slate-700 text-slate-700"} 
          />
        ))}
      </div>
    );
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl overflow-hidden flex flex-col h-full">
      {/* Customer & Food Header split */}
      <div className="flex flex-col md:flex-row border-b border-slate-700/50">
        
        {/* Customer Info */}
        <div className="flex-1 p-6 border-b md:border-b-0 md:border-r border-slate-700/50 bg-slate-900/20">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Customer Profile</h3>
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-orange-500/50 shrink-0">
              <Image src={review.customer.avatar} alt={review.customer.name} fill className="object-cover" />
            </div>
            <div className="flex flex-col">
              <h4 className="text-lg font-bold text-white">{review.customer.name}</h4>
              <span className="text-sm text-slate-400 flex items-center gap-1 mt-0.5">
                <Mail size={12} /> {review.customer.email}
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 mt-4">
            <div className="bg-slate-800/80 p-2.5 rounded-xl border border-slate-700/30">
              <span className="flex items-center gap-1 text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-0.5">
                <ShoppingBag size={10} /> Orders
              </span>
              <span className="font-bold text-slate-200">14 (Loyal)</span>
            </div>
            <div className="bg-slate-800/80 p-2.5 rounded-xl border border-slate-700/30">
              <span className="flex items-center gap-1 text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-0.5">
                <DollarSign size={10} /> Spent
              </span>
              <span className="font-bold text-slate-200">$450.50</span>
            </div>
          </div>
        </div>

        {/* Food Info */}
        <div className="flex-1 p-6 bg-slate-900/20">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Food Item</h3>
          <div className="flex gap-4">
            <div className="relative w-20 h-20 rounded-xl overflow-hidden border border-slate-700/50 shrink-0">
              <Image src={review.food.image} alt={review.food.name} fill className="object-cover" />
            </div>
            <div className="flex flex-col justify-center gap-1">
              <h4 className="text-lg font-bold text-slate-200 leading-tight">{review.food.name}</h4>
              <span className="text-xs text-orange-400 font-semibold bg-orange-500/10 px-2 py-0.5 rounded-md w-fit">
                {review.food.category}
              </span>
              <span className="text-xs text-slate-500 font-medium flex items-center gap-1 mt-1">
                Order ID: {review.orderId}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Review Content */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          {renderStars(review.rating)}
          <span className="text-xs text-slate-500 flex items-center gap-1 font-medium">
            <Clock size={12} /> {new Date(review.createdAt).toLocaleString()}
          </span>
        </div>
        
        <p className="text-slate-200 leading-relaxed mb-6">
          "{review.review}"
        </p>

        {review.reviewImages && review.reviewImages.length > 0 && (
          <div className="mt-4 border-t border-slate-700/50 pt-4">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Attached Images</h4>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {review.reviewImages.map((img, idx) => (
                <div key={idx} className="relative w-32 h-32 rounded-xl overflow-hidden border border-slate-700/50 shrink-0 cursor-pointer hover:border-orange-500/50 transition-colors">
                  <Image src={img} alt="Review attachment" fill className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
