"use client";

import { Bike, ShoppingBag, UtensilsCrossed, XCircle } from "lucide-react";

export default function OrderAnalytics({ breakdown }) {
  const total = breakdown.delivery + breakdown.takeaway + breakdown.dineIn + breakdown.cancelled;
  
  const metrics = [
    { name: "Delivery", value: breakdown.delivery, icon: Bike, color: "text-cyan-400", bg: "bg-cyan-500/10", border: "border-cyan-500/20" },
    { name: "Takeaway", value: breakdown.takeaway, icon: ShoppingBag, color: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/20" },
    { name: "Dine-In", value: breakdown.dineIn, icon: UtensilsCrossed, color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
    { name: "Cancelled", value: breakdown.cancelled, icon: XCircle, color: "text-rose-400", bg: "bg-rose-500/10", border: "border-rose-500/20" },
  ];

  return (
    <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 h-full flex flex-col">
      <h3 className="text-lg font-bold text-white mb-6">Order Distribution</h3>
      
      <div className="flex-1 flex flex-col justify-center gap-4">
        {metrics.map((metric, idx) => {
          const percentage = ((metric.value / total) * 100).toFixed(1);
          return (
            <div key={idx} className={`p-4 rounded-xl border ${metric.border} ${metric.bg} flex items-center justify-between`}>
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg bg-slate-900/40 ${metric.color}`}>
                  <metric.icon size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-200">{metric.name}</h4>
                  <p className="text-xs text-slate-400">{metric.value} orders</p>
                </div>
              </div>
              <div className={`text-lg font-bold ${metric.color}`}>
                {percentage}%
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
