"use client";

import { Clock, Activity } from "lucide-react";

export default function PeakHoursCard({ hourlySales }) {
  const maxSales = Math.max(...hourlySales.map(h => h.sales));
  const avgPrepTime = Math.round(hourlySales.reduce((sum, h) => sum + h.prepTime, 0) / hourlySales.length);

  return (
    <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 flex flex-col">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Activity className="text-orange-400" size={20} /> Peak Business Hours
        </h3>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <span className="w-2 h-2 rounded-full bg-orange-500" /> Sales Volume
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Clock size={12} className="text-blue-400" /> Avg Prep: {avgPrepTime}m
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-end justify-between gap-1 relative min-h-[250px] mt-4">
        {hourlySales.map((hour, idx) => {
          const heightPercentage = (hour.sales / maxSales) * 100;
          const isPeak = heightPercentage > 75;
          
          return (
            <div key={idx} className="flex flex-col items-center justify-end h-full flex-1 relative group">
              
              {/* Tooltip */}
              <div className="absolute -top-12 bg-slate-900 border border-slate-700 text-white text-xs py-1.5 px-2.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-20 shadow-xl flex flex-col gap-1 items-center">
                <span className="font-bold text-orange-400">{hour.sales} sales</span>
                <span className="text-[10px] text-slate-400 flex items-center gap-1"><Clock size={10} /> {hour.prepTime}m prep</span>
              </div>

              {/* Bar */}
              <div className="w-full max-w-[40px] bg-slate-700/50 rounded-t-lg relative overflow-hidden group-hover:bg-slate-600 transition-colors h-full flex items-end justify-center">
                <div 
                  className={`w-full rounded-t-sm transition-all duration-1000 group-hover:brightness-110 ${isPeak ? 'bg-gradient-to-t from-orange-600 to-orange-400 shadow-[0_0_15px_rgba(249,115,22,0.3)]' : 'bg-slate-600'}`}
                  style={{ height: `${heightPercentage}%` }}
                />
              </div>
              <span className={`text-[10px] sm:text-xs font-medium mt-3 whitespace-nowrap ${isPeak ? 'text-orange-400 font-bold' : 'text-slate-400'}`}>
                {hour.time}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
