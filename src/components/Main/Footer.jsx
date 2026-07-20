'use client';

import React from 'react';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-zinc-950 border-t border-zinc-900 text-zinc-400 text-xs font-sans">
            <div className="max-w-7xl mx-auto px-4 py-12 md:py-16 space-y-12">

                {/* Top Section: Brand + Links Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">

                    {/* Brand Identity */}
                    <div className="space-y-4 lg:col-span-2">
                        <div className="flex items-center gap-2">
                            <span className="text-lg font-black tracking-wider text-zinc-100 uppercase">
                                Resto<span className="text-amber-500">Mind</span>
                            </span>
                            <span className="text-[9px] font-bold bg-amber-500/10 text-amber-500 border border-amber-500/20 px-2 py-0.5 rounded">
                                v2.4.0
                            </span>
                        </div>
                        <p className="text-zinc-500 text-xs leading-relaxed max-w-sm">
                            Automated kitchen orchestration engine engineered for next-generation hospitality platforms. Seamlessly balancing chefs, nodes, and high-volume operations.
                        </p>
                        {/* System Live Indicator */}
                        <div className="flex items-center gap-2 pt-1">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
                            <span className="text-[10px] font-mono font-bold tracking-wide text-zinc-500 uppercase">
                                All Systems Operational
                            </span>
                        </div>
                    </div>

                    {/* Column 1: Control Panel */}
                    <div className="space-y-3">
                        <h4 className="font-bold text-zinc-200 uppercase tracking-wider text-[11px]">Management</h4>
                        <ul className="space-y-2">
                            <li><a href="/orders" className="hover:text-amber-500 transition">Order Pipeline</a></li>
                            <li><a href="/analytics" className="hover:text-amber-500 transition">Kitchen Analytics</a></li>
                            <li><a href="/chef-stations" className="hover:text-amber-500 transition">Chef Grid</a></li>
                            <li><a href="/inventory" className="hover:text-amber-500 transition">Inventory Stocks</a></li>
                        </ul>
                    </div>

                    {/* Column 2: Architecture */}
                    <div className="space-y-3">
                        <h4 className="font-bold text-zinc-200 uppercase tracking-wider text-[11px]">Company</h4>
                        <ul className="space-y-2">
                            <li><a href="/about" className="hover:text-amber-500 transition">Our Vision</a></li>
                            <li><a href="/contact" className="hover:text-amber-500 transition">Contact Devs</a></li>
                            <li><a href="/careers" className="hover:text-amber-500 transition">Engineering Roles</a></li>
                            <li><a href="/press" className="hover:text-amber-500 transition">Logistics Blog</a></li>
                        </ul>
                    </div>

                    {/* Column 3: Legal & Security */}
                    <div className="space-y-3">
                        <h4 className="font-bold text-zinc-200 uppercase tracking-wider text-[11px]">Compliance</h4>
                        <ul className="space-y-2">
                            <li><a href="/privacy" className="hover:text-amber-500 transition">Privacy Protocols</a></li>
                            <li><a href="/terms" className="hover:text-amber-500 transition">Service Level (SLA)</a></li>
                            <li><a href="/security" className="hover:text-amber-500 transition">Database Encryption</a></li>
                            <li><a href="/refund" className="hover:text-amber-500 transition">Gateway Policies</a></li>
                        </ul>
                    </div>

                </div>

                {/* Divider Line */}
                <hr className="border-zinc-900" />

                {/* Bottom Section: Copyright + Extra Info */}
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-zinc-600 text-[11px]">
                    <p>© {currentYear} RestoMind Enterprise Suite. All data models and structural assets are encrypted.</p>

                    {/* Social / Dev Handles */}
                    <div className="flex gap-4 font-medium">
                        <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-zinc-400 transition">GitHub Workspace</a>
                        <span>•</span>
                        <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-zinc-400 transition">Enterprise Node</a>
                        <span>•</span>
                        <a href="/status" className="hover:text-zinc-400 transition">Cloud Dashboard</a>
                    </div>
                </div>

            </div>
        </footer>
    );
}