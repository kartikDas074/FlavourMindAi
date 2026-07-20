"use client";

import { Search, Filter, RefreshCcw, RotateCcw, ChevronDown } from "lucide-react";

export default function FilterToolbar({ onFilterChange }) {
  return (
    <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-4 mb-6">
      <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
        
        {/* Search */}
        <div className="relative w-full lg:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search Order ID, Customer Name..." 
            className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl py-2.5 pl-10 pr-4 text-white placeholder-slate-400 focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 transition-all text-sm"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
          {/* Status Filter */}
          <div className="relative">
            <select className="appearance-none bg-slate-900/50 border border-slate-700/50 rounded-xl py-2.5 pl-4 pr-10 text-white text-sm focus:outline-none focus:border-orange-500/50 cursor-pointer">
              <option value="">Status: All</option>
              <option value="pending">Pending</option>
              <option value="preparing">Preparing</option>
              <option value="ready">Ready</option>
              <option value="out_for_delivery">Out for Delivery</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>

          {/* Order Type */}
          <div className="relative">
            <select className="appearance-none bg-slate-900/50 border border-slate-700/50 rounded-xl py-2.5 pl-4 pr-10 text-white text-sm focus:outline-none focus:border-orange-500/50 cursor-pointer">
              <option value="">Type: All</option>
              <option value="delivery">Delivery</option>
              <option value="takeaway">Takeaway</option>
              <option value="dine_in">Dine In</option>
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>

          {/* Payment Status */}
          <div className="relative hidden md:block">
            <select className="appearance-none bg-slate-900/50 border border-slate-700/50 rounded-xl py-2.5 pl-4 pr-10 text-white text-sm focus:outline-none focus:border-orange-500/50 cursor-pointer">
              <option value="">Payment: All</option>
              <option value="paid">Paid</option>
              <option value="pending">Pending</option>
              <option value="refunded">Refunded</option>
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>

          {/* Sort */}
          <div className="relative hidden xl:block">
            <select className="appearance-none bg-slate-900/50 border border-slate-700/50 rounded-xl py-2.5 pl-4 pr-10 text-white text-sm focus:outline-none focus:border-orange-500/50 cursor-pointer">
              <option value="newest">Sort: Newest</option>
              <option value="oldest">Sort: Oldest</option>
              <option value="highest_amount">Sort: Highest Amount</option>
              <option value="lowest_amount">Sort: Lowest Amount</option>
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 ml-auto lg:ml-0">
            <button className="p-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700/50 rounded-xl text-slate-300 hover:text-white transition-colors group">
              <RotateCcw size={18} className="group-hover:-rotate-90 transition-transform duration-300" />
            </button>
            <button className="p-2.5 bg-orange-500/10 hover:bg-orange-500/20 border border-orange-500/20 rounded-xl text-orange-400 hover:text-orange-300 transition-colors group">
              <RefreshCcw size={18} className="group-hover:rotate-180 transition-transform duration-500" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
