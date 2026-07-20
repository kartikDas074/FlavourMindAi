"use client";

import { Sparkles, Zap, Wand2, RefreshCw, FileSearch, AlignLeft, Send, PenTool, CheckCircle, HelpCircle } from "lucide-react";

export default function AIBlogAssistant({ isEditor = false }) {
  const dashboardActions = [
    { name: "Generate Blog", icon: Wand2 },
    { name: "Rewrite Content", icon: RefreshCw },
    { name: "Improve SEO", icon: FileSearch },
    { name: "Generate Meta Description", icon: AlignLeft },
    { name: "Generate Social Caption", icon: Send }
  ];

  const editorActions = [
    { name: "Generate Blog", icon: Wand2 },
    { name: "Continue Writing", icon: PenTool },
    { name: "Rewrite Content", icon: RefreshCw },
    { name: "Improve Grammar", icon: CheckCircle },
    { name: "SEO Optimization", icon: FileSearch },
    { name: "Generate Conclusion", icon: AlignLeft },
    { name: "Generate FAQ", icon: HelpCircle }
  ];

  const actions = isEditor ? editorActions : dashboardActions;

  return (
    <div className="bg-slate-800/50 backdrop-blur-md border border-orange-500/20 rounded-2xl p-6 relative overflow-hidden group h-full flex flex-col shadow-[0_0_30px_rgba(249,115,22,0.1)]">
      <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-[80px] pointer-events-none" />
      
      <div className="relative z-10 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-orange-500/20 text-orange-400 rounded-xl shadow-[0_0_15px_rgba(249,115,22,0.3)]">
                <Sparkles size={24} />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white tracking-tight">AI Blog Assistant</h2>
                <p className="text-xs text-slate-400">Generate SEO optimized restaurant blogs and micro-copy.</p>
              </div>
            </div>
            <span className="shrink-0 bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
              <Zap size={10} className="fill-amber-400" /> Coming Soon
            </span>
          </div>

          <div className="p-4 bg-slate-900/40 border border-slate-700/50 rounded-xl mb-6 text-sm text-slate-300">
            <p className="font-semibold text-orange-400 mb-1 flex items-center gap-1.5">
              <Sparkles size={14} /> AI Suggestions
            </p>
            <ul className="list-disc pl-4 space-y-1.5 text-xs text-slate-400">
              <li>Use 'secrets-to-perfect-italian-truffle-pasta' to rank for recipes.</li>
              <li>Include tags like 'Organic' and 'Sourdough' to engage healthy eaters.</li>
              <li>Aim for a 6-minute reading time for best conversions.</li>
            </ul>
          </div>
        </div>

        <div className={`grid gap-2 ${isEditor ? "grid-cols-2" : "grid-cols-1"}`}>
          {actions.map((action, idx) => (
            <button 
              key={idx}
              disabled
              className="flex items-center gap-2 p-3 bg-slate-900/60 border border-slate-700/50 rounded-xl text-slate-400 opacity-60 cursor-not-allowed hover:bg-slate-800/80 transition-colors text-xs font-semibold"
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
