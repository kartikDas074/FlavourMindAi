"use client";

import { useState } from "react";
import { Save, Sparkles, Image as ImageIcon, Eye, FileText, CheckCircle } from "lucide-react";
import Image from "next/image";

export default function BlogForm({ initialData = null }) {
  const [formData, setFormData] = useState({
    title: initialData?.title || "",
    slug: initialData?.slug || "",
    category: initialData?.category || "Recipes",
    author: initialData?.author || "",
    featured: initialData?.featured || false,
    shortDescription: initialData?.shortDescription || "",
    content: initialData?.content || "",
    metaTitle: initialData?.title || "",
    metaDescription: initialData?.shortDescription || "",
    keywords: initialData?.tags?.join(", ") || "",
    coverImage: initialData?.coverImage || "",
    status: initialData?.status || "draft",
    publishedDate: initialData?.publishedDate ? new Date(initialData.publishedDate).toISOString().split('T')[0] : ""
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleTitleChange = (e) => {
    const title = e.target.value;
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    setFormData(prev => ({
      ...prev,
      title,
      slug,
      metaTitle: title
    }));
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      
      {/* Left side: Main Content Forms */}
      <div className="xl:col-span-2 space-y-6">
        
        {/* Basic Info */}
        <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6">
          <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <FileText className="text-orange-400" size={18} /> Basic Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Blog Title</label>
              <input 
                type="text" 
                name="title" 
                value={formData.title} 
                onChange={handleTitleChange}
                placeholder="e.g., 10 Secrets to the Perfect Italian Truffle Pasta" 
                className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-orange-500/50 transition-all text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Slug</label>
              <input 
                type="text" 
                name="slug" 
                value={formData.slug} 
                onChange={handleChange}
                placeholder="auto-generated-from-title" 
                className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-orange-500/50 transition-all text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Category</label>
              <select 
                name="category" 
                value={formData.category} 
                onChange={handleChange}
                className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-orange-500/50 transition-all text-sm"
              >
                <option value="Recipes">Recipes</option>
                <option value="Beverages">Beverages</option>
                <option value="Culinary Trends">Culinary Trends</option>
                <option value="Healthy Eats">Healthy Eats</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Author</label>
              <input 
                type="text" 
                name="author" 
                value={formData.author} 
                onChange={handleChange}
                placeholder="Chef Giovanni" 
                className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-orange-500/50 transition-all text-sm"
              />
            </div>
            <div className="flex items-center gap-3">
              <input 
                type="checkbox" 
                id="featured"
                name="featured" 
                checked={formData.featured} 
                onChange={handleChange}
                className="w-5 h-5 bg-slate-900 border border-slate-700 rounded text-orange-500 focus:ring-orange-500"
              />
              <label htmlFor="featured" className="text-sm font-semibold text-slate-200 cursor-pointer">
                Mark as Featured Post
              </label>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6">
          <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <ImageIcon className="text-orange-400" size={18} /> Article Content
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Short Description</label>
              <textarea 
                name="shortDescription" 
                value={formData.shortDescription} 
                onChange={handleChange}
                placeholder="A brief snippet of what this article covers..." 
                className="w-full h-20 bg-slate-900/50 border border-slate-700/50 rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-orange-500/50 transition-all text-sm resize-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 font-sans flex items-center justify-between">
                <span>Body Content</span>
                <span className="text-[10px] text-orange-400 font-semibold bg-orange-500/10 px-2 py-0.5 rounded-full flex items-center gap-1">
                  Markdown Supported
                </span>
              </label>
              <textarea 
                name="content" 
                value={formData.content} 
                onChange={handleChange}
                placeholder="Write your beautiful article here..." 
                className="w-full h-80 bg-slate-900/50 border border-slate-700/50 rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-orange-500/50 transition-all text-sm resize-y font-mono"
              />
            </div>
          </div>
        </div>

        {/* SEO Information */}
        <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6">
          <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <Sparkles className="text-orange-400" size={18} /> SEO Optimization
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Meta Title</label>
              <input 
                type="text" 
                name="metaTitle" 
                value={formData.metaTitle} 
                onChange={handleChange}
                className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-orange-500/50 transition-all text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Keywords (Comma separated)</label>
              <input 
                type="text" 
                name="keywords" 
                value={formData.keywords} 
                onChange={handleChange}
                placeholder="Truffle, Italian, Pasta, Culinary" 
                className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-orange-500/50 transition-all text-sm"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Meta Description</label>
              <textarea 
                name="metaDescription" 
                value={formData.metaDescription} 
                onChange={handleChange}
                className="w-full h-20 bg-slate-900/50 border border-slate-700/50 rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-orange-500/50 transition-all text-sm resize-none"
              />
            </div>
          </div>
        </div>

      </div>

      {/* Right side: Sidebar panels */}
      <div className="space-y-6">
        
        {/* Cover Image URL & Preview */}
        <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6">
          <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <ImageIcon className="text-orange-400" size={18} /> Cover Image
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Image URL</label>
              <input 
                type="text" 
                name="coverImage" 
                value={formData.coverImage} 
                onChange={handleChange}
                placeholder="https://images.unsplash.com/photo-..." 
                className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-orange-500/50 transition-all text-sm"
              />
            </div>
            
            <div className="relative w-full aspect-video rounded-xl bg-slate-900/60 overflow-hidden border border-slate-700/50 flex items-center justify-center">
              {formData.coverImage ? (
                <Image src={formData.coverImage} alt="Cover Preview" fill className="object-cover" />
              ) : (
                <div className="flex flex-col items-center justify-center text-slate-500 gap-1.5 p-4 text-center">
                  <ImageIcon size={28} />
                  <span className="text-xs">Provide an image URL to see a live preview.</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Publish & Status */}
        <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6">
          <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <CheckCircle className="text-orange-400" size={18} /> Publish Panel
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Status</label>
              <select 
                name="status" 
                value={formData.status} 
                onChange={handleChange}
                className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-orange-500/50 transition-all text-sm"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
            
            {formData.status === "published" && (
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Publish Date</label>
                <input 
                  type="date" 
                  name="publishedDate" 
                  value={formData.publishedDate} 
                  onChange={handleChange}
                  className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-orange-500/50 transition-all text-sm"
                />
              </div>
            )}

            <button className="w-full flex items-center justify-center gap-2 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-sm font-semibold transition-all shadow-[0_0_15px_rgba(249,115,22,0.3)] mt-2">
              <Save size={16} /> {initialData ? "Update Post" : "Create Post"}
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
