'use client';

import React from 'react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-amber-500/30 selection:text-amber-400">

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-zinc-900 py-20 md:py-32">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full opacity-10 pointer-events-none">
          <div className="absolute top-12 left-10 w-72 h-72 bg-amber-500 rounded-full blur-[120px]" />
          <div className="absolute bottom-12 right-10 w-96 h-96 bg-zinc-500 rounded-full blur-[150px]" />
        </div>

        <div className="max-w-5xl mx-auto px-4 text-center space-y-6 relative z-10">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-500 bg-amber-500/10 px-3 py-1 rounded-full">
            The Culinary Revolution
          </span>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight bg-gradient-to-b from-zinc-50 via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
            We Architect Smart Kitchens.<br />You Serve Perfection.
          </h1>
          <p className="text-zinc-400 text-sm md:text-lg max-w-3xl mx-auto leading-relaxed">
            RestoMind started with a simple question: Why should kitchen operations feel chaotic when technology is evolving so fast? Today, we empower thousands of businesses globally to automate their workflow, minimize waste, and serve clients instantly.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-20 space-y-28">

        {/* Core Value Pillars */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 bg-zinc-900 border border-zinc-800 rounded-2xl space-y-4 hover:border-zinc-700 transition">
            <div className="text-2xl w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center font-bold">⚡</div>
            <h3 className="text-lg font-bold text-zinc-100">Hyper Automation</h3>
            <p className="text-zinc-400 text-xs leading-relaxed">
              From real-time dynamic AI discounts to smart lane-cook allocation, we cut technical friction so your team can focus on taste.
            </p>
          </div>
          <div className="p-8 bg-zinc-900 border border-zinc-800 rounded-2xl space-y-4 hover:border-zinc-700 transition">
            <div className="text-2xl w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center font-bold">📊</div>
            <h3 className="text-lg font-bold text-zinc-100">Data-Driven Metrics</h3>
            <p className="text-zinc-400 text-xs leading-relaxed">
              Track live chef performance, ingredient yields, and gross financial statistics inside a single, unified operations dashboard.
            </p>
          </div>
          <div className="p-8 bg-zinc-900 border border-zinc-800 rounded-2xl space-y-4 hover:border-zinc-700 transition">
            <div className="text-2xl w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center font-bold">🌱</div>
            <h3 className="text-lg font-bold text-zinc-100">Eco-Friendly Scale</h3>
            <p className="text-zinc-400 text-xs leading-relaxed">
              By monitoring precise cooking times and predictive order mapping, our system naturally helps reduce food waste by up to 30%.
            </p>
          </div>
        </section>

        {/* Big Story Display */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 p-2 aspect-video lg:aspect-square flex items-center justify-center">
            <img
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=800&auto=format&fit=crop"
              alt="Our Work Culture"
              className="w-full h-full object-cover rounded-xl opacity-50"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-extrabold text-zinc-100">
              Built by Engineers, Tailored for Top Chefs
            </h2>
            <p className="text-zinc-400 text-sm leading-relaxed">
              We understand that the hospitality sector is brutal. Margins are razor-thin, customer retention relies on pure consistency, and miscommunication between riders, waiters, and kitchen teams happens constantly.
            </p>
            <p className="text-zinc-400 text-sm leading-relaxed">
              That's why our OS isn't just another standard point of sale. We engineered it with fail-safes. Whether you are running a single neighborhood takeaway truck or a national multi-franchise restaurant chain, RestoMind flexes to fit your exact kitchen dynamic.
            </p>

            {/* Quick Stat Counter */}
            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-zinc-900">
              <div>
                <p className="text-3xl font-black text-amber-500">45M+</p>
                <p className="text-xs text-zinc-500 font-medium">Orders Processed Successfully</p>
              </div>
              <div>
                <p className="text-3xl font-black text-zinc-100">99.9%</p>
                <p className="text-xs text-zinc-500 font-medium">Cloud Infrastructure Uptime</p>
              </div>
            </div>
          </div>
        </section>

        {/* Corporate Timeline / Milestones */}
        <section className="space-y-8 bg-zinc-900/40 border border-zinc-900 p-8 md:p-12 rounded-3xl">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h2 className="text-2xl font-bold text-zinc-100">Our Strategic Evolution</h2>
            <p className="text-zinc-500 text-xs">A brief look at how we disrupted the traditional restaurant framework.</p>
          </div>

          <div className="space-y-6 max-w-3xl mx-auto pt-6">
            <div className="flex gap-4 items-start">
              <span className="text-xs font-mono font-bold text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded border border-amber-500/20">2023</span>
              <div>
                <h4 className="text-sm font-bold text-zinc-200">The Blueprint Core</h4>
                <p className="text-zinc-400 text-xs mt-1">Launched our basic kitchen ticketing module focusing entirely on low latency order routing between frontend UI and cook screens.</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <span className="text-xs font-mono font-bold text-zinc-400 bg-zinc-800 px-2.5 py-1 rounded border border-zinc-700">2024</span>
              <div>
                <h4 className="text-sm font-bold text-zinc-200">AI Component Integration</h4>
                <p className="text-zinc-400 text-xs mt-1">Introduced automated predictive preparation algorithms, dynamically pricing under-allocated stock items to boost organic conversions.</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <span className="text-xs font-mono font-bold text-zinc-400 bg-zinc-800 px-2.5 py-1 rounded border border-zinc-700">2026</span>
              <div>
                <h4 className="text-sm font-bold text-zinc-200">Global Enterprise Node</h4>
                <p className="text-zinc-400 text-xs mt-1">Expanding services horizontally across multi-region kitchen nodes, scaling delivery network automation frameworks seamlessly.</p>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}