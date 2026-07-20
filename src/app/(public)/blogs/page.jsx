"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, ChevronDown, Clock, Eye, ThumbsUp, Calendar, ArrowRight, Sparkles, Zap } from "lucide-react";
import PublicNavbar from "@/components/public/Navbar";
import PublicNewsletter from "@/components/public/Newsletter";
import { blogs } from "@/data/blogs";

export default function PublicBlogsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const filteredBlogs = blogs.filter(blog => {
    const matchesSearch = blog.title.toLowerCase().includes(search.toLowerCase()) || 
                          blog.shortDescription.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = !category || blog.category === category;
    return matchesSearch && matchesCategory;
  });

  const featured = blogs.find(b => b.featured) || blogs[0];
  const regularBlogs = filteredBlogs.filter(b => b.id !== featured.id);

  const topics = ["Healthy Foods", "Restaurant Tips", "Recipes", "Beverages", "Culinary Trends"];

  return (
    <div className="bg-slate-950 min-h-screen text-slate-100 font-sans">
      <PublicNavbar />

      <main className="p-6 max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-2 py-6">
          <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">Restaurant Blogs</h1>
          <p className="text-slate-400 text-sm md:text-base max-w-lg mx-auto">
            Learn recipes, healthy food tips, and restaurant stories curated by our expert chefs.
          </p>
        </div>

        {/* Featured Blog Hero */}
        {featured && !search && !category && (
          <section className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-3xl overflow-hidden group">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative w-full aspect-video lg:h-full min-h-[300px]">
                <Image src={featured.coverImage} alt={featured.title} fill className="object-cover group-hover:scale-102 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-slate-950/80 via-transparent to-transparent" />
              </div>
              <div className="p-6 md:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <span className="text-xs font-bold text-orange-400 bg-orange-500/10 px-3 py-1 rounded-full border border-orange-500/20 w-fit block">
                    {featured.category}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-white leading-tight group-hover:text-orange-400 transition-colors">
                    {featured.title}
                  </h2>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {featured.shortDescription}
                  </p>
                </div>
                <div className="flex items-center justify-between border-t border-slate-700/50 pt-6">
                  <div className="flex items-center gap-4 text-xs text-slate-500 font-medium">
                    <span className="flex items-center gap-1"><Clock size={12} /> {featured.readingTime}</span>
                    <span className="flex items-center gap-1"><Eye size={12} /> {featured.views} views</span>
                  </div>
                  <Link 
                    href={`/blogs/${featured.id.replace('BLOG-', '')}`}
                    className="flex items-center gap-1 text-sm font-bold text-orange-400 hover:text-orange-300 group"
                  >
                    Read Story <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Toolbar & Search */}
        <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-4 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles..." 
              className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl py-2 pl-9 pr-4 text-white placeholder-slate-400 focus:outline-none focus:border-orange-500/50 transition-all text-xs"
            />
          </div>

          <div className="relative w-full sm:w-auto">
            <select 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="appearance-none w-full sm:w-48 bg-slate-900/50 border border-slate-700/50 rounded-xl py-2 pl-3 pr-8 text-white text-xs focus:outline-none focus:border-orange-500/50 cursor-pointer"
            >
              <option value="">Category: All</option>
              <option value="Recipes">Recipes</option>
              <option value="Beverages">Beverages</option>
              <option value="Culinary Trends">Culinary Trends</option>
              <option value="Healthy Eats">Healthy Eats</option>
            </select>
            <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>
        </div>

        {/* Main Grid: Articles vs Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* Article Cards (col-span-3) */}
          <div className="lg:col-span-3">
            {regularBlogs.length === 0 ? (
              <div className="bg-slate-800/30 border border-slate-700/50 rounded-2xl p-12 text-center text-slate-500">
                No matching articles found.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {regularBlogs.map((blog) => (
                  <div key={blog.id} className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl overflow-hidden hover:border-orange-500/30 transition-all flex flex-col justify-between group">
                    <div className="relative w-full aspect-video">
                      <Image src={blog.coverImage} alt={blog.title} fill className="object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <span className="text-[10px] font-bold text-orange-400 bg-orange-500/10 px-2.5 py-0.5 rounded border border-orange-500/20 w-fit block mb-2">
                          {blog.category}
                        </span>
                        <h3 className="text-base font-bold text-white group-hover:text-orange-400 transition-colors line-clamp-2 leading-snug">
                          {blog.title}
                        </h3>
                        <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">{blog.shortDescription}</p>
                      </div>
                      <div className="flex items-center justify-between border-t border-slate-700/30 pt-4 mt-auto">
                        <span className="text-[10px] text-slate-500 font-medium flex items-center gap-1"><Clock size={10} /> {blog.readingTime}</span>
                        <Link 
                          href={`/blogs/${blog.id.replace('BLOG-', '')}`}
                          className="text-xs font-bold text-orange-400 hover:text-orange-300 flex items-center gap-1"
                        >
                          Read More <ArrowRight size={10} />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar & AI recommendations (col-span-1) */}
          <div className="lg:col-span-1 space-y-6 flex flex-col">
            
            {/* Popular Topics */}
            <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-5">
              <h3 className="text-sm font-bold text-white mb-4">Popular Topics</h3>
              <div className="flex flex-wrap gap-2">
                {topics.map((t, idx) => (
                  <button 
                    key={idx}
                    className="text-xs bg-slate-900/60 border border-slate-700/50 text-slate-300 hover:text-orange-400 hover:border-orange-500/20 px-3 py-1.5 rounded-lg transition-all"
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* AI Reading Suggestions */}
            <div className="bg-slate-800/50 backdrop-blur-md border border-orange-500/25 rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between shadow-[0_0_30px_rgba(249,115,22,0.15)] flex-1 min-h-[300px]">
              <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full blur-[80px] pointer-events-none" />
              
              <div className="relative z-10 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-orange-500/20 text-orange-400 rounded-xl">
                        <Sparkles size={20} />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white leading-tight font-sans">AI Reading Advisor</h4>
                        <p className="text-[10px] text-slate-400">Related articles matching your appetite.</p>
                      </div>
                    </div>
                    <span className="shrink-0 bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider flex items-center gap-1">
                      <Zap size={8} className="fill-amber-400" /> Coming Soon
                    </span>
                  </div>

                  <div className="space-y-3 mt-4">
                    <div className="bg-slate-900/40 p-3.5 rounded-xl border border-slate-700/50">
                      <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Recommended Articles</span>
                      <p className="text-xs text-slate-200">The Chemistry of Chocolate Lava Cake</p>
                    </div>
                    <div className="bg-slate-900/40 p-3.5 rounded-xl border border-slate-700/50">
                      <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Related Topics</span>
                      <p className="text-xs text-slate-200">Low-carb dinner bowls, Specialty espresso recipes</p>
                    </div>
                  </div>
                </div>

                <button disabled className="w-full py-2.5 bg-slate-900/60 border border-slate-700/50 text-slate-500 rounded-xl text-xs font-bold cursor-not-allowed hover:bg-slate-800 transition-colors mt-6">
                  Personalize Reader
                </button>
              </div>
            </div>

          </div>

        </div>

        {/* Newsletter */}
        <section className="py-12 border-t border-slate-900">
          <PublicNewsletter />
        </section>

      </main>
    </div>
  );
}
