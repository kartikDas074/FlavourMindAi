"use client";

import { Brain, Zap, TrendingUp, Package, Percent, Menu, LineChart, Sparkles } from "lucide-react";

export default function AIBusinessInsightCard() {
  const insights = [
    "Revenue increased by 18%.",
    "Burger sales are growing rapidly.",
    "Desserts need promotion.",
    "Friday evening is the busiest period.",
    "Weekend combo campaign is recommended."
  ];

  const actions = [
    { name: "Predict Future Sales", icon: TrendingUp },
    { name: "Forecast Inventory", icon: Package },
    { name: "Recommend Discount", icon: Percent },
    { name: "Smart Menu Opt.", icon: Menu },
    { name: "Detect Sales Trends", icon: LineChart },
  ];

  return (
    <div className="bg-slate-800/50 backdrop-blur-md border border-orange-500/50 rounded-2xl p-6 relative overflow-hidden group h-full flex flex-col shadow-[0_0_30px_rgba(249,115,22,0.15)]">
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-orange-500/20 rounded-full blur-[80px] pointer-events-none" />
      
      <div className="relative z-10 flex-1 flex flex-col">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-orange-500/20 text-orange-400 rounded-xl shadow-[0_0_15px_rgba(249,115,22,0.3)]">
              <Brain size={24} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">AI Business Advisor</h2>
              <p className="text-xs text-slate-400">Future AI-powered business analysis engine.</p>
            </div>
          </div>
          <span className="shrink-0 bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
            <Zap size={10} className="fill-amber-400" /> Coming Soon
          </span>
        </div>

        <div className="bg-slate-900/40 rounded-xl border border-slate-700/50 p-4 mb-6 flex-1">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
            <Sparkles size={12} className="text-orange-400" /> Key Discoveries
          </h4>
          <ul className="space-y-3">
            {insights.map((insight, idx) => (
              <li key={idx} className="flex items-center gap-2 text-sm text-slate-200">
                <span className="w-1.5 h-1.5 bg-orange-500 rounded-full shrink-0" />
                {insight}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 mt-auto">
          {actions.map((action, idx) => (
            <button 
              key={idx}
              disabled
              className="flex flex-col items-center justify-center gap-1.5 p-3 bg-slate-900/60 border border-slate-700/50 rounded-xl text-slate-400 opacity-60 cursor-not-allowed hover:bg-slate-800/80 transition-colors text-[10px] font-semibold text-center"
            >
              <action.icon size={16} className="text-orange-400/70 mb-1" />
              {action.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
