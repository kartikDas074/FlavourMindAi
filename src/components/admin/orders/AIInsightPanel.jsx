"use client";

import { Sparkles, TrendingUp, Clock, AlertTriangle, Lightbulb, PieChart } from "lucide-react";

export default function AIInsightPanel() {
  const insights = [
    { icon: Clock, title: "Peak ordering time", value: "7:30 PM - 9:00 PM", color: "text-blue-400" },
    { icon: PieChart, title: "Best selling category", value: "Sushi & Japanese", color: "text-emerald-400" },
    { icon: Lightbulb, title: "Suggested promotion", value: "10% off Desserts (Low Demand)", color: "text-amber-400" },
    { icon: AlertTriangle, title: "Kitchen workload", value: "High capacity (Grill Station)", color: "text-orange-400" },
    { icon: TrendingUp, title: "Expected demand tomorrow", value: "+12% vs Last Tuesday", color: "text-purple-400" },
  ];

  const actions = [
    "Predict Sales",
    "Demand Forecast",
    "Optimize Kitchen",
    "Recommend Combo Offers"
  ];

  return (
    <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 relative overflow-hidden group h-full flex flex-col">
      {/* Decorative background glow */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-orange-500/10 rounded-full blur-3xl group-hover:bg-orange-500/20 transition-all duration-700 pointer-events-none" />
      
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 bg-orange-500/10 rounded-lg">
          <Sparkles className="text-orange-400" size={20} />
        </div>
        <h2 className="text-lg font-bold text-white bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
          FlavorMind AI Insights
        </h2>
      </div>

      <div className="flex-1 flex flex-col gap-4">
        {insights.map((insight, idx) => (
          <div key={idx} className="flex items-start gap-3">
            <div className={`mt-0.5 ${insight.color}`}>
              <insight.icon size={16} />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">{insight.title}</p>
              <p className="text-sm font-semibold text-slate-200 mt-0.5">{insight.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 pt-4 border-t border-slate-700/50 flex flex-wrap gap-2">
        {actions.map((action, idx) => (
          <button 
            key={idx}
            disabled
            className="flex-1 min-w-[120px] text-xs font-medium px-3 py-2 bg-slate-900/50 border border-slate-700/50 rounded-lg text-slate-400 opacity-70 cursor-not-allowed hover:bg-slate-800 relative overflow-hidden group/btn"
          >
            {action}
            <span className="absolute inset-0 flex items-center justify-center bg-slate-900/90 text-[10px] text-orange-400 font-bold opacity-0 group-hover/btn:opacity-100 transition-opacity">
              COMING SOON
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
