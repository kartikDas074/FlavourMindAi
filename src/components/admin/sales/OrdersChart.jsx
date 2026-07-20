"use client";

import { ShoppingCart } from "lucide-react";

export default function OrdersChart({ trendData }) {
  const maxOrders = Math.max(...trendData.map(d => d.orders));

  return (
    <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 flex flex-col h-[350px]">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <ShoppingCart className="text-blue-400" size={20} /> Orders Trend
        </h3>
        <select className="bg-slate-900/50 border border-slate-700/50 rounded-lg px-3 py-1.5 text-sm text-slate-300 focus:outline-none focus:border-blue-500/50">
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
              <span className="text-[10px] text-slate-500 w-8">{Math.round(maxOrders * step)}</span>
              <div className="flex-1 border-b border-dashed border-slate-700/50" />
            </div>
          ))}
        </div>

        {/* Line / Points visualization (Simulated via flex absolute positioning) */}
        <div className="relative z-10 flex-1 flex items-end justify-between px-8 h-[calc(100%-32px)]">
          
          {/* Connecting SVG Line Simulation */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
            <polyline
              points={trendData.map((d, i) => {
                const x = ((i + 0.5) / trendData.length) * 100;
                const y = 100 - ((d.orders / maxOrders) * 100);
                return `${x}%,${y}%`;
              }).join(' ')}
              fill="none"
              stroke="rgba(96, 165, 250, 0.5)"
              strokeWidth="3"
              strokeLinejoin="round"
              className="drop-shadow-[0_0_8px_rgba(96,165,250,0.8)]"
            />
          </svg>

          {trendData.map((data, idx) => {
            const heightPercentage = (data.orders / maxOrders) * 100;
            return (
              <div key={idx} className="flex flex-col items-center justify-end h-full w-full relative group">
                <div 
                  className="absolute w-3 h-3 bg-blue-500 border-2 border-slate-900 rounded-full z-20 group-hover:scale-150 group-hover:bg-blue-400 transition-all shadow-[0_0_10px_rgba(96,165,250,0.8)] cursor-pointer"
                  style={{ bottom: `calc(${heightPercentage}% - 6px)` }}
                />
                
                {/* Tooltip */}
                <div 
                  className="absolute bg-slate-900 border border-slate-700 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-30"
                  style={{ bottom: `calc(${heightPercentage}% + 12px)` }}
                >
                  {data.orders} orders
                </div>

                <div className="h-full w-full opacity-0 group-hover:opacity-10 transition-opacity bg-blue-500/10 absolute bottom-0 z-0"></div>
                <span className="text-xs text-slate-400 font-medium absolute -bottom-6">{data.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
