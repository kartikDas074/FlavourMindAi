"use client";

import { Flame, Clock, Users, Utensils } from "lucide-react";

export default function KitchenQueue({ orders }) {
  const pending = orders.filter(o => o.status === "pending").length;
  const preparing = orders.filter(o => o.status === "preparing").length;
  const ready = orders.filter(o => o.status === "ready").length;

  return (
    <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6">
      <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
        <Flame className="text-orange-400" size={20} />
        Kitchen Queue
      </h2>
      
      <div className="flex justify-between mb-6">
        <div className="flex flex-col items-center flex-1 border-r border-slate-700/50">
          <span className="text-3xl font-bold text-amber-400">{pending}</span>
          <span className="text-slate-400 text-xs font-medium uppercase tracking-wider mt-1">Pending</span>
        </div>
        <div className="flex flex-col items-center flex-1 border-r border-slate-700/50">
          <span className="text-3xl font-bold text-orange-400 animate-pulse">{preparing}</span>
          <span className="text-slate-400 text-xs font-medium uppercase tracking-wider mt-1">Preparing</span>
        </div>
        <div className="flex flex-col items-center flex-1">
          <span className="text-3xl font-bold text-blue-400">{ready}</span>
          <span className="text-slate-400 text-xs font-medium uppercase tracking-wider mt-1">Ready</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-700/50">
        <div className="flex items-center gap-3 bg-slate-800/80 p-3 rounded-xl border border-slate-700/30">
          <div className="p-2 bg-slate-700/50 rounded-lg text-slate-300">
            <Clock size={16} />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Avg Cooking Time</p>
            <p className="text-sm text-white font-bold">14 mins</p>
          </div>
        </div>
        <div className="flex items-center gap-3 bg-slate-800/80 p-3 rounded-xl border border-slate-700/30">
          <div className="p-2 bg-slate-700/50 rounded-lg text-slate-300">
            <Utensils size={16} />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Kitchen Capacity</p>
            <p className="text-sm text-white font-bold">78%</p>
          </div>
        </div>
      </div>
    </div>
  );
}
