"use client";

import Image from "next/image";
import { Phone, Mail, MessageSquare, Star, ShoppingBag, DollarSign, Heart } from "lucide-react";

export default function CustomerCard({ customer }) {
  return (
    <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 flex flex-col h-full">
      <h3 className="text-lg font-bold text-white mb-4">Customer Profile</h3>
      
      <div className="flex items-center gap-4 mb-6">
        <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-orange-500/50 shrink-0">
          <Image 
            src={customer.avatar} 
            alt={customer.name}
            fill
            className="object-cover"
          />
        </div>
        <div>
          <h4 className="text-lg font-bold text-white">{customer.name}</h4>
          <div className="flex items-center gap-1.5 text-orange-400 text-xs font-semibold mt-0.5">
            <Star size={12} className="fill-orange-400" />
            {customer.loyaltyLevel} Member
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 text-sm mb-6">
        <div className="flex items-center gap-3 text-slate-300">
          <Phone size={16} className="text-slate-500" />
          {customer.phone}
        </div>
        <div className="flex items-center gap-3 text-slate-300">
          <Mail size={16} className="text-slate-500" />
          {customer.email}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-6 bg-slate-900/30 rounded-xl p-3 border border-slate-700/30">
        <div className="flex flex-col gap-1">
          <span className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
            <ShoppingBag size={12} /> Orders
          </span>
          <span className="font-bold text-slate-200">{customer.previousOrders}</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
            <DollarSign size={12} /> Spent
          </span>
          <span className="font-bold text-slate-200">${customer.totalSpending.toFixed(2)}</span>
        </div>
        <div className="flex flex-col gap-1 col-span-2">
          <span className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
            <Heart size={12} /> Favorite Category
          </span>
          <span className="font-bold text-slate-200">{customer.favoriteCategory}</span>
        </div>
      </div>

      <div className="mt-auto grid grid-cols-3 gap-2">
        <button className="flex items-center justify-center gap-2 p-2.5 bg-slate-700/50 hover:bg-orange-500 hover:text-white border border-slate-600 rounded-xl text-slate-300 transition-all text-xs font-semibold">
          <Phone size={14} /> Call
        </button>
        <button className="flex items-center justify-center gap-2 p-2.5 bg-slate-700/50 hover:bg-orange-500 hover:text-white border border-slate-600 rounded-xl text-slate-300 transition-all text-xs font-semibold">
          <Mail size={14} /> Email
        </button>
        <button className="flex items-center justify-center gap-2 p-2.5 bg-slate-700/50 hover:bg-orange-500 hover:text-white border border-slate-600 rounded-xl text-slate-300 transition-all text-xs font-semibold">
          <MessageSquare size={14} /> Message
        </button>
      </div>
    </div>
  );
}
