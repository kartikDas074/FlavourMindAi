"use client";

import Image from "next/image";
import { TrendingUp, TrendingDown, AlertTriangle } from "lucide-react";

export default function FoodPerformance({ topSelling, worstSelling }) {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
      
      {/* Best Selling */}
      <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl overflow-hidden flex flex-col">
        <div className="p-6 border-b border-slate-700/50 flex justify-between items-center">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <TrendingUp className="text-emerald-400" size={20} /> Best Selling Foods
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-900/20 text-slate-400 text-xs uppercase tracking-wider">
                <th className="py-3 px-6 font-semibold">Food</th>
                <th className="py-3 px-6 font-semibold">Orders</th>
                <th className="py-3 px-6 font-semibold">Revenue</th>
                <th className="py-3 px-6 font-semibold">Growth</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {topSelling.map((food, idx) => (
                <tr key={idx} className="hover:bg-slate-700/20 transition-colors">
                  <td className="py-3 px-6">
                    <div className="flex items-center gap-3">
                      <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-slate-600 shrink-0">
                        <Image src={food.image} alt={food.name} fill className="object-cover" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-slate-200">{food.name}</span>
                        <span className="text-xs text-slate-500">{food.category}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-6 text-sm text-slate-300">{food.orders}</td>
                  <td className="py-3 px-6 text-sm font-semibold text-emerald-400">${food.revenue.toLocaleString()}</td>
                  <td className="py-3 px-6">
                    <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-full">
                      {food.growth}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Lowest Performing */}
      <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl overflow-hidden flex flex-col">
        <div className="p-6 border-b border-slate-700/50 flex justify-between items-center">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <TrendingDown className="text-rose-400" size={20} /> Lowest Performing
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-900/20 text-slate-400 text-xs uppercase tracking-wider">
                <th className="py-3 px-6 font-semibold">Food</th>
                <th className="py-3 px-6 font-semibold">Revenue</th>
                <th className="py-3 px-6 font-semibold">Decline</th>
                <th className="py-3 px-6 font-semibold">Recommendation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {worstSelling.map((food, idx) => (
                <tr key={idx} className="hover:bg-slate-700/20 transition-colors">
                  <td className="py-3 px-6 flex flex-col justify-center h-[65px]">
                    <span className="text-sm font-medium text-slate-200">{food.name}</span>
                    <span className="text-xs text-slate-500">{food.category}</span>
                  </td>
                  <td className="py-3 px-6 text-sm font-semibold text-slate-300">${food.revenue.toLocaleString()}</td>
                  <td className="py-3 px-6">
                    <span className="text-xs font-bold text-rose-400 bg-rose-500/10 px-2 py-1 rounded-full">
                      {food.decline}
                    </span>
                  </td>
                  <td className="py-3 px-6">
                    <span className="flex items-center gap-1.5 text-[11px] text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-1 rounded-lg line-clamp-2">
                      <AlertTriangle size={10} className="shrink-0" /> {food.recommendation}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
