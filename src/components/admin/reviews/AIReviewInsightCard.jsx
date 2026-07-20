"use client";

import { Sparkles, Zap, MessageSquare, AlertTriangle, Lightbulb, PieChart } from "lucide-react";

export default function AIReviewInsightCard() {
  const insights = [
    "Customers love the burgers.",
    "Delivery satisfaction increased.",
    "Waiting time complaints decreased.",
    "Desserts have the highest average rating."
  ];

  const actions = [
    { name: "Summarize Reviews", icon: MessageSquare },
    { name: "Detect Negative Reviews", icon: AlertTriangle },
    { name: "Extract Common Complaints", icon: PieChart },
    { name: "Generate Business Suggestions", icon: Lightbulb },
  ];

  return (
    <div className="bg-slate-800/50 backdrop-blur-md border border-orange-500/20 rounded-2xl p-6 relative overflow-hidden group h-full flex flex-col">
      <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-[80px] pointer-events-none" />
      
      <div className="relative z-10 flex-1 flex flex-col">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-orange-500/20 text-orange-400 rounded-xl shadow-[0_0_15px_rgba(249,115,22,0.3)]">
              <Sparkles size={24} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">FlavorMind AI Review Insights</h2>
              <p className="text-xs text-slate-400">AI analyzes customer feedback and highlights restaurant improvements.</p>
            </div>
          </div>
          <span className="shrink-0 bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
            <Zap size={10} className="fill-amber-400" /> Coming Soon
          </span>
        </div>

        <ul className="space-y-3 mb-6 flex-1">
          {insights.map((insight, idx) => (
            <li key={idx} className="flex items-center gap-2 text-sm text-slate-300">
              <span className="w-1.5 h-1.5 bg-orange-500 rounded-full shrink-0" />
              {insight}
            </li>
          ))}
        </ul>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-auto">
          {actions.map((action, idx) => (
            <button 
              key={idx}
              disabled
              className="flex items-center justify-center gap-2 p-2.5 bg-slate-900/60 border border-slate-700/50 rounded-xl text-slate-400 opacity-60 cursor-not-allowed hover:bg-slate-800/80 transition-colors text-xs font-medium"
            >
              <action.icon size={14} className="text-orange-400/70" />
              {action.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
