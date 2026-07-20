import Link from "next/link";
import BlogSummaryCards from "@/components/admin/blogs/BlogSummaryCards";
import BlogTable from "@/components/admin/blogs/BlogTable";
import AIBlogAssistant from "@/components/admin/blogs/AIBlogAssistant";
import { blogs } from "@/data/blogs";
import { Plus, Download, RefreshCcw, Search, ChevronDown } from "lucide-react";

export default function AdminBlogsPage() {
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Blog Management</h1>
          <p className="text-slate-400 mt-1 text-sm">
            Manage restaurant blogs and AI generated content.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/admin/blogs/add" className="flex items-center gap-2 px-4 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-sm font-medium transition-all shadow-[0_0_15px_rgba(249,115,22,0.3)]">
            <Plus size={16} /> Create Blog
          </Link>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-slate-800/80 hover:bg-slate-700 border border-slate-700/50 rounded-xl text-slate-200 text-sm font-medium transition-all">
            <Download size={16} /> Export
          </button>
          <button className="p-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700/50 rounded-xl text-slate-300 transition-colors">
            <RefreshCcw size={16} />
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <BlogSummaryCards blogs={blogs} />

      {/* Main layout: Table & Sidebar */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        
        {/* Left Side: Toolbar and List */}
        <div className="xl:col-span-3 space-y-6 flex flex-col">
          
          {/* Toolbar */}
          <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Search Title or Category..." 
                className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl py-2 pl-9 pr-4 text-white placeholder-slate-400 focus:outline-none focus:border-orange-500/50 transition-all text-xs"
              />
            </div>
            
            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
              <div className="relative flex-1 md:flex-none">
                <select className="appearance-none w-full bg-slate-900/50 border border-slate-700/50 rounded-xl py-2 pl-3 pr-8 text-white text-xs focus:outline-none focus:border-orange-500/50 cursor-pointer">
                  <option value="">Category: All</option>
                  <option value="recipes">Recipes</option>
                  <option value="beverages">Beverages</option>
                  <option value="trends">Culinary Trends</option>
                </select>
                <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>

              <div className="relative flex-1 md:flex-none">
                <select className="appearance-none w-full bg-slate-900/50 border border-slate-700/50 rounded-xl py-2 pl-3 pr-8 text-white text-xs focus:outline-none focus:border-orange-500/50 cursor-pointer">
                  <option value="">Status: All</option>
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
                <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Table */}
          <BlogTable blogs={blogs} />
        </div>

        {/* Right Side: AI Assistant */}
        <div className="xl:col-span-1">
          <AIBlogAssistant isEditor={false} />
        </div>

      </div>

    </div>
  );
}
