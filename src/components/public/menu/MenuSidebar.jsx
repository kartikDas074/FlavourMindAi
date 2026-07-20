"use client";

import Image from "next/image";
import Link from "next/link";
import { Star, Flame, Eye } from "lucide-react";
import { mockFoods } from "@/data/foods";

export default function MenuSidebar() {
  const popular = mockFoods.filter(f => f.featured).slice(0, 3);
  const specials = mockFoods.filter(f => f.todaySpecial).slice(0, 3);

  const categories = [
    { name: "Appetizers", count: 12 },
    { name: "Main Course", count: 14 },
    { name: "Desserts", count: 9 },
    { name: "Beverages", count: 15 },
    { name: "Salads", count: 8 },
    { name: "Soups", count: 7 },
  ];

  return (
    <aside className="space-y-6 hidden lg:block">
      
      {/* Categories */}
      <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-5">
        <h3 className="text-base font-bold text-white mb-4">Categories</h3>
        <div className="space-y-2">
          {categories.map((cat, i) => (
            <button 
              key={i} 
              className="w-full flex items-center justify-between text-sm text-slate-400 hover:text-orange-500 py-1.5 transition-colors"
            >
              <span>{cat.name}</span>
              <span className="text-xs bg-slate-900 px-2 py-0.5 rounded-md text-slate-500">{cat.count}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Popular Foods */}
      <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-5">
        <h3 className="text-base font-bold text-white mb-4 flex items-center gap-1.5">
          <Star size={16} className="text-amber-400 fill-amber-400" /> Popular Dishes
        </h3>
        <div className="space-y-4">
          {popular.map((food) => (
            <div key={food.id} className="flex gap-3 items-center">
              <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-slate-700">
                <Image src={food.image} alt={food.name} fill className="object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-slate-200 truncate leading-tight">{food.name}</h4>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs font-bold text-emerald-400">${food.price}</span>
                  <span className="flex items-center text-[10px] text-amber-400 font-bold gap-0.5"><Star size={10} className="fill-current" /> {food.rating}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Today's Special */}
      <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-5">
        <h3 className="text-base font-bold text-white mb-4 flex items-center gap-1.5">
          <Flame size={16} className="text-orange-500 fill-orange-500" /> Today's Specials
        </h3>
        <div className="space-y-4">
          {specials.map((food) => (
            <div key={food.id} className="flex gap-3 items-center">
              <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-slate-700">
                <Image src={food.image} alt={food.name} fill className="object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-slate-200 truncate leading-tight">{food.name}</h4>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs font-bold text-emerald-400">${food.price}</span>
                  <span className="text-[10px] text-orange-400 bg-orange-500/10 px-1.5 py-0.5 rounded border border-orange-500/20 font-bold uppercase tracking-wider scale-95">Offer</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </aside>
  );
}
