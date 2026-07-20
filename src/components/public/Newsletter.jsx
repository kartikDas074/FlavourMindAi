"use client";

import { Mail, Sparkles } from "lucide-react";

export default function PublicNewsletter() {
  return (
    <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-3xl p-8 md:p-12 relative overflow-hidden group max-w-5xl mx-auto shadow-[0_0_30px_rgba(249,115,22,0.05)]">
      <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full blur-[80px] pointer-events-none" />
      
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-3 text-center md:text-left max-w-md">
          <span className="text-xs font-bold text-orange-400 bg-orange-500/10 px-3 py-1 rounded-full border border-orange-500/20 uppercase tracking-wider flex items-center gap-1.5 w-fit mx-auto md:mx-0">
            <Sparkles size={10} className="fill-orange-400" /> Newsletter
          </span>
          <h3 className="text-2xl font-bold text-white tracking-tight">Stay updated with culinary trends</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            Subscribe to receive updates on seasonal menus, private dining events, and AI recommendations.
          </p>
        </div>

        <div className="w-full max-w-md flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="w-full bg-slate-900/60 border border-slate-750 border-slate-700/50 rounded-xl py-3 pl-10 pr-4 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-orange-500/50 transition-colors"
            />
          </div>
          <button className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-sm font-semibold transition-all shadow-lg shadow-orange-500/20">
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
}
