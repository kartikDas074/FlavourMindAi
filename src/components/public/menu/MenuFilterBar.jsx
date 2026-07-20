"use client";

import { Search, ChevronDown, RotateCcw } from "lucide-react";

export default function MenuFilterBar({ search, setSearch, category, setCategory }) {
  const categories = ["All", "Appetizers", "Main Course", "Desserts", "Beverages", "Salads", "Soups"];

  return (
    <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-4 mb-6">
      <div className="flex flex-col xl:flex-row gap-4 items-center justify-between">
        
        {/* Search */}
        <div className="relative w-full xl:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input 
            type="text" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search dish name..." 
            className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl py-2 pl-9 pr-4 text-white placeholder-slate-400 focus:outline-none focus:border-orange-500/50 transition-all text-xs"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto">
          {/* Category */}
          <div className="relative">
            <select 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="appearance-none bg-slate-900/50 border border-slate-700/50 rounded-xl py-2 pl-3 pr-8 text-white text-xs focus:outline-none focus:border-orange-500/50 cursor-pointer"
            >
              {categories.map((c, idx) => (
                <option key={idx} value={c}>{c}</option>
              ))}
            </select>
            <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>

          {/* Price Range */}
          <div className="relative">
            <select className="appearance-none bg-slate-900/50 border border-slate-700/50 rounded-xl py-2 pl-3 pr-8 text-white text-xs focus:outline-none focus:border-orange-500/50 cursor-pointer">
              <option value="">Price: All</option>
              <option value="under20">Under $20</option>
              <option value="20to40">$20 - $40</option>
              <option value="over40">Over $40</option>
            </select>
            <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>

          {/* Rating */}
          <div className="relative hidden md:block">
            <select className="appearance-none bg-slate-900/50 border border-slate-700/50 rounded-xl py-2 pl-3 pr-8 text-white text-xs focus:outline-none focus:border-orange-500/50 cursor-pointer">
              <option value="">Rating: All</option>
              <option value="4.5">4.5+ Stars</option>
              <option value="4">4.0+ Stars</option>
            </select>
            <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>

          {/* Diet Preferences */}
          <div className="relative hidden md:block">
            <select className="appearance-none bg-slate-900/50 border border-slate-700/50 rounded-xl py-2 pl-3 pr-8 text-white text-xs focus:outline-none focus:border-orange-500/50 cursor-pointer">
              <option value="">Diet: All</option>
              <option value="veg">Vegetarian</option>
              <option value="nonveg">Non-Vegetarian</option>
            </select>
            <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>

          {/* Sort */}
          <div className="relative ml-auto xl:ml-0">
            <select className="appearance-none bg-slate-900/50 border border-slate-700/50 rounded-xl py-2 pl-3 pr-8 text-white text-xs focus:outline-none focus:border-orange-500/50 cursor-pointer">
              <option value="popular">Sort: Popular</option>
              <option value="price_low">Price: Low to High</option>
              <option value="price_high">Price: High to Low</option>
              <option value="newest">Sort: Newest</option>
            </select>
            <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>

          <button className="p-2 bg-slate-800 hover:bg-slate-700 border border-slate-700/50 rounded-xl text-slate-400 hover:text-white transition-colors">
            <RotateCcw size={14} />
          </button>
        </div>

      </div>
    </div>
  );
}
