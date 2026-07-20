"use client";

import { Cpu, Zap, Route, Clock, UserCheck, Timer, BarChart, ChefHat } from "lucide-react";

export default function AILogisticsPanel() {
  const features = [
    { name: "Optimize Delivery Route", icon: Route },
    { name: "Predict Kitchen Delay", icon: Clock },
    { name: "Auto Assign Rider", icon: UserCheck },
    { name: "Estimate Delivery Time", icon: Timer },
    { name: "Detect Peak Hours", icon: BarChart },
    { name: "Smart Kitchen Scheduling", icon: ChefHat },
  ];

  return (
    <div className="bg-slate-800/50 backdrop-blur-md border border-orange-500/20 rounded-2xl p-6 relative overflow-hidden group h-full">
      {/* Heavy Orange Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-orange-500/10 rounded-full blur-[80px] pointer-events-none" />
      
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-orange-500/20 text-orange-400 rounded-xl shadow-[0_0_15px_rgba(249,115,22,0.3)]">
              <Cpu size={24} />
            </div>
            <h3 className="text-xl font-bold text-white tracking-tight">FlavorMind AI Logistics</h3>
          </div>
          <span className="bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1 shadow-[0_0_10px_rgba(245,158,11,0.2)]">
            <Zap size={12} className="fill-amber-400" />
            Coming Soon
          </span>
        </div>
        
        <p className="text-sm text-slate-400 mb-6 border-b border-slate-700/50 pb-4">
          Future AI-powered restaurant logistics assistant. Will automate routing, scheduling, and delay predictions automatically.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {features.map((feature, idx) => (
            <button 
              key={idx}
              disabled
              className="flex items-center gap-3 p-3 bg-slate-900/60 border border-slate-700/50 rounded-xl text-slate-400 opacity-60 cursor-not-allowed hover:bg-slate-800/80 transition-colors text-left"
            >
              <feature.icon size={16} className="text-orange-400/70" />
              <span className="text-xs font-medium">{feature.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
