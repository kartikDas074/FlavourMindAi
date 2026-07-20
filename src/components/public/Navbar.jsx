"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Sparkles } from "lucide-react";

export default function PublicNavbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Menu", href: "/menu" },
    { label: "Blogs", href: "/blogs" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="p-1.5 bg-orange-500 rounded-lg text-white group-hover:scale-105 transition-transform">
              <Sparkles size={18} className="fill-current" />
            </div>
            <span className="text-lg font-black text-white tracking-wider uppercase font-sans">
              FlavorMind<span className="text-orange-500">.AI</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link, i) => (
              <Link 
                key={i} 
                href={link.href}
                className="text-sm font-semibold text-slate-300 hover:text-orange-500 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            <Link href="/customer/profile" className="text-xs font-bold text-slate-400 hover:text-white transition-colors">
              Customer DB
            </Link>
            <Link href="/admin/orders" className="text-xs font-bold text-slate-400 hover:text-white transition-colors">
              Admin DB
            </Link>
            <Link 
              href="/login" 
              className="text-sm font-semibold text-slate-300 hover:text-white transition-colors px-3 py-1.5 rounded-lg border border-slate-700/50 hover:bg-slate-800"
            >
              Login
            </Link>
            <button className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold rounded-xl shadow-[0_0_15px_rgba(249,115,22,0.3)] transition-all">
              Reserve Table
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-400 hover:text-white focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 py-4 px-6 space-y-3">
          {navLinks.map((link, i) => (
            <Link 
              key={i} 
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block text-base font-semibold text-slate-300 hover:text-orange-500 transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <div className="h-px bg-slate-800 my-2" />
          <div className="flex flex-col gap-2">
            <Link 
              href="/customer/profile" 
              onClick={() => setIsOpen(false)}
              className="text-sm font-semibold text-slate-400 hover:text-white"
            >
              Customer Dashboard
            </Link>
            <Link 
              href="/admin/orders" 
              onClick={() => setIsOpen(false)}
              className="text-sm font-semibold text-slate-400 hover:text-white"
            >
              Admin Dashboard
            </Link>
            <Link 
              href="/login" 
              onClick={() => setIsOpen(false)}
              className="text-sm font-semibold text-slate-300 hover:text-white text-center py-2 border border-slate-700/50 rounded-xl"
            >
              Login
            </Link>
            <button className="w-full py-2.5 bg-orange-500 text-white text-sm font-bold rounded-xl">
              Reserve Table
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
