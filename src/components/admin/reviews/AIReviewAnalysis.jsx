"use client";

import { Sparkles, Zap, Brain, MessageCircle, AlertCircle, Lightbulb } from "lucide-react";

export default function AIReviewAnalysis({ review }) {
  const analysisData = {
    positive: {
      emotion: "Satisfied, Delighted",
      topics: ["Food Quality", "Flavor", "Portion Size"],
      improvements: "Maintain current quality standards. Suggest upselling drinks next time."
    },
    neutral: {
      emotion: "Indifferent",
      topics: ["Value for Money", "Average Taste"],
      improvements: "Consider offering a small discount on next purchase to increase loyalty."
    },
    negative: {
      emotion: "Disappointed, Frustrated",
      topics: ["Delivery Time", "Temperature", "Customer Service"],
      improvements: "Investigate kitchen dispatch times. Offer sincere apology and a full refund or replacement."
    }
  };

  const data = analysisData[review.sentiment] || analysisData.neutral;

  const actions = [
    "Generate Summary",
    "Auto Draft Reply",
    "Detect Fake Review",
    "Improve Restaurant Response"
  ];

  return (
    <div className="bg-slate-800/50 backdrop-blur-md border border-orange-500/20 rounded-2xl p-6 relative overflow-hidden group h-full flex flex-col">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-orange-500/10 rounded-full blur-[80px] pointer-events-none" />
      
      <div className="relative z-10 flex-1 flex flex-col">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-orange-500/20 text-orange-400 rounded-xl shadow-[0_0_15px_rgba(249,115,22,0.3)]">
              <Sparkles size={24} />
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">FlavorMind AI Analysis</h2>
          </div>
          <span className="shrink-0 bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
            <Zap size={10} className="fill-amber-400" /> Coming Soon
          </span>
        </div>

        <div className="space-y-4 mb-8 flex-1">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-700/50">
              <span className="flex items-center gap-1.5 text-xs text-slate-400 font-bold uppercase tracking-wider mb-2">
                <Brain size={14} className="text-purple-400" /> Sentiment
              </span>
              <span className="text-sm font-bold text-slate-200 capitalize">{review.sentiment}</span>
            </div>
            <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-700/50">
              <span className="flex items-center gap-1.5 text-xs text-slate-400 font-bold uppercase tracking-wider mb-2">
                <MessageCircle size={14} className="text-blue-400" /> Emotion
              </span>
              <span className="text-sm font-bold text-slate-200">{data.emotion}</span>
            </div>
          </div>
          
          <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-700/50">
            <span className="flex items-center gap-1.5 text-xs text-slate-400 font-bold uppercase tracking-wider mb-2">
              <AlertCircle size={14} className="text-amber-400" /> Common Topics
            </span>
            <div className="flex flex-wrap gap-2">
              {data.topics.map((t, i) => (
                <span key={i} className="text-xs bg-slate-800 text-slate-300 px-2 py-1 rounded-md border border-slate-700">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-700/50">
            <span className="flex items-center gap-1.5 text-xs text-slate-400 font-bold uppercase tracking-wider mb-2">
              <Lightbulb size={14} className="text-emerald-400" /> Suggested Action
            </span>
            <p className="text-sm text-slate-300 leading-relaxed">{data.improvements}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-auto">
          {actions.map((action, idx) => (
            <button 
              key={idx}
              disabled
              className="flex items-center justify-center gap-2 p-3 bg-slate-900/60 border border-slate-700/50 rounded-xl text-slate-400 opacity-60 cursor-not-allowed hover:bg-slate-800/80 transition-colors text-xs font-semibold relative overflow-hidden group"
            >
              <Sparkles size={14} className="text-orange-400/70" />
              {action}
              <span className="absolute inset-0 flex items-center justify-center bg-slate-900/90 text-[10px] text-orange-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-wider">
                Coming Soon
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
