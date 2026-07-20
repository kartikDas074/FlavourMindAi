"use client";

import { TrendingUp } from "lucide-react";

export default function RevenueChart({ trendData }) {
  // Find max for scaling
  const maxRevenue = Math.max(...trendData.map(d => d.revenue));

  return (
    <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 flex flex-col h-[350px]">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <TrendingUp className="text-emerald-400" size={20} /> Revenue Trend
        </h3>
        <select className="bg-slate-900/50 border border-slate-700/50 rounded-lg px-3 py-1.5 text-sm text-slate-300 focus:outline-none focus:border-emerald-500/50">
          <option>This Week</option>
          <option>Last Week</option>
          <option>This Month</option>
        </select>
      </div>

      <div className="flex-1 flex items-end justify-between gap-2 relative">
        {/* Y Axis Guides */}
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-8">
          {[1, 0.75, 0.5, 0.25, 0].map((step, idx) => (
            <div key={idx} className="flex items-center w-full">
              <span className="text-[10px] text-slate-500 w-8">${(maxRevenue * step / 1000).toFixed(1)}k</span>
              <div className="flex-1 border-b border-dashed border-slate-700/50" />
            </div>
          ))}
        </div>

        {/* Bars */}
        <div className="relative z-10 flex-1 flex items-end justify-between px-8 h-[calc(100%-32px)]">
          {trendData.map((data, idx) => {
            const heightPercentage = (data.revenue / maxRevenue) * 100;
            return (
              <div key={idx} className="flex flex-col items-center gap-2 group w-full relative">
                
                {/* Tooltip */}
                <div className="absolute -top-10 bg-slate-900 border border-slate-700 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-20">
                  ${data.revenue.toLocaleString()}
                </div>

                <div className="w-8 md:w-12 bg-slate-700/50 rounded-t-lg relative overflow-hidden group-hover:bg-slate-600 transition-colors h-full flex items-end justify-center">
                  <div 
                    className="w-full bg-gradient-to-t from-emerald-600 to-emerald-400 rounded-t-sm transition-all duration-1000 group-hover:brightness-110"
                    style={{ height: `${heightPercentage}%` }}
                  />
                </div>
                <span className="text-xs text-slate-400 font-medium">{data.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
