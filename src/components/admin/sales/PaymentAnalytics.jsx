"use client";

import { CreditCard, Smartphone, Banknote, RefreshCcw } from "lucide-react";

export default function PaymentAnalytics({ payments }) {
  const total = payments.card + payments.bkash + payments.cash;
  
  const cardPct = ((payments.card / total) * 100).toFixed(0);
  const bkashPct = ((payments.bkash / total) * 100).toFixed(0);
  const cashPct = ((payments.cash / total) * 100).toFixed(0);

  return (
    <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 h-full flex flex-col">
      <h3 className="text-lg font-bold text-white mb-6">Payment Methods</h3>
      
      <div className="flex-1 flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* CSS Donut Chart */}
        <div className="relative w-40 h-40 shrink-0 mx-auto">
          {/* Base Circle (Cash) */}
          <div className="absolute inset-0 rounded-full bg-slate-600" />
          
          {/* Bkash Slice */}
          <div 
            className="absolute inset-0 rounded-full bg-pink-500"
            style={{ clipPath: 'polygon(50% 50%, 50% 0, 100% 0, 100% 100%, 0 100%, 0 0, 50% 0)', transform: `rotate(${cashPct * 3.6}deg)` }}
          />
          
          {/* Card Slice */}
          <div 
            className="absolute inset-0 rounded-full bg-indigo-500"
            style={{ clipPath: 'polygon(50% 50%, 50% 0, 100% 0, 100% 100%, 0 100%, 0 0, 50% 0)', transform: `rotate(${(parseInt(cashPct) + parseInt(bkashPct)) * 3.6}deg)` }}
          />
          
          {/* Inner Circle (Hole) */}
          <div className="absolute inset-4 bg-slate-800 rounded-full flex flex-col items-center justify-center">
            <span className="text-2xl font-bold text-white">{total}%</span>
            <span className="text-[10px] text-slate-400 uppercase tracking-wider">Processed</span>
          </div>
        </div>

        {/* Legend */}
        <div className="flex-1 w-full space-y-3">
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/40 border border-slate-700/50">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-indigo-500/20 text-indigo-400"><CreditCard size={16} /></div>
              <span className="text-sm font-medium text-slate-200">Card</span>
            </div>
            <span className="text-sm font-bold text-white">{cardPct}%</span>
          </div>
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/40 border border-slate-700/50">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-pink-500/20 text-pink-400"><Smartphone size={16} /></div>
              <span className="text-sm font-medium text-slate-200">Bkash</span>
            </div>
            <span className="text-sm font-bold text-white">{bkashPct}%</span>
          </div>
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/40 border border-slate-700/50">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-slate-600/20 text-slate-400"><Banknote size={16} /></div>
              <span className="text-sm font-medium text-slate-200">Cash</span>
            </div>
            <span className="text-sm font-bold text-white">{cashPct}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
