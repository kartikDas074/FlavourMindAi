"use client";

import { UploadCloud, FileSpreadsheet, Database, Zap } from "lucide-react";

export default function CSVAnalyzer() {
  return (
    <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 h-full flex flex-col justify-center items-center text-center relative overflow-hidden group">
      
      <div className="absolute top-4 right-4">
        <span className="bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
          <Zap size={10} className="fill-amber-400" /> Coming Soon
        </span>
      </div>

      <div className="w-20 h-20 bg-slate-900/60 border border-slate-700/50 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500 shadow-xl">
        <UploadCloud size={32} className="text-emerald-400" />
      </div>
      
      <h3 className="text-lg font-bold text-white mb-2">Offline Data Analyzer</h3>
      <p className="text-sm text-slate-400 max-w-[250px] mb-6">
        Upload historical CSV data to generate AI insights and predict future sales trends.
      </p>

      <div className="w-full space-y-3">
        <button disabled className="w-full flex items-center justify-center gap-2 p-3 bg-slate-900/40 border border-dashed border-slate-600 rounded-xl text-slate-500 hover:text-slate-400 hover:border-slate-500 transition-colors cursor-not-allowed">
          <UploadCloud size={16} /> Upload CSV File
        </button>
        <div className="grid grid-cols-2 gap-3">
          <button disabled className="flex items-center justify-center gap-2 p-3 bg-slate-900/60 border border-slate-700/50 rounded-xl text-slate-500 transition-colors cursor-not-allowed text-xs font-semibold">
            <FileSpreadsheet size={14} /> Analyze Sales
          </button>
          <button disabled className="flex items-center justify-center gap-2 p-3 bg-slate-900/60 border border-slate-700/50 rounded-xl text-slate-500 transition-colors cursor-not-allowed text-xs font-semibold">
            <Database size={14} /> Analyze DB
          </button>
        </div>
      </div>
    </div>
  );
}
