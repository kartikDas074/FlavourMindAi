import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, Eye, Calendar, Sparkles, Zap, BookOpen, ThumbsUp, MessageSquare } from "lucide-react";
import PublicNavbar from "@/components/public/Navbar";
import { blogs } from "@/data/blogs";
import Image from "next/image";

export default async function PublicBlogDetailsPage({ params }) {
  const { id } = await params;
  const blogId = `BLOG-${id}`;
  const blog = blogs.find(b => b.id === blogId);

  if (!blog) {
    notFound();
  }

  const related = blogs.filter(b => b.category === blog.category && b.id !== blog.id).slice(0, 2);

  const toc = [
    { label: "1. Introduction", anchor: "#intro" },
    { label: "2. The Key Ingredients", anchor: "#ingredients" },
    { label: "3. Heat Control Mastery", anchor: "#heat-control" },
    { label: "4. Conclusion", anchor: "#conclusion" },
  ];

  return (
    <div className="bg-slate-950 min-h-screen text-slate-100 font-sans">
      <PublicNavbar />

      <main className="p-6 max-w-7xl mx-auto space-y-6">
        
        {/* Navigation back link */}
        <div>
          <Link href="/blogs" className="flex items-center gap-2 px-3 py-2 bg-slate-800/80 hover:bg-slate-700 border border-slate-700/50 rounded-xl text-slate-300 hover:text-white transition-colors text-xs font-semibold w-fit">
            <ArrowLeft size={14} /> Back to Blogs
          </Link>
        </div>

        {/* Cover details */}
        <div className="relative w-full aspect-video md:h-96 rounded-3xl overflow-hidden border border-slate-850">
          <Image src={blog.coverImage} alt={blog.title} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <span className="text-xs font-bold text-orange-400 bg-orange-500/10 px-3 py-1 rounded-full border border-orange-500/20 backdrop-blur-sm">
              {blog.category}
            </span>
            <h1 className="text-2xl md:text-4xl font-extrabold text-white mt-3 leading-tight tracking-tight">
              {blog.title}
            </h1>
          </div>
        </div>

        {/* Layout grid: Content vs TOC & AI Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Main article content (col-span-3) */}
          <div className="lg:col-span-3 space-y-6 bg-slate-850 bg-slate-800/20 border border-slate-700/50 rounded-2xl p-6 md:p-8">
            
            {/* Metadata header row */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-700/50 pb-6">
              <div>
                <span className="text-xs text-slate-500 block font-semibold uppercase">Written By</span>
                <span className="text-sm font-bold text-slate-200">{blog.author}</span>
              </div>
              <div className="flex items-center gap-4 text-xs text-slate-400 font-semibold">
                <span className="flex items-center gap-1"><Calendar size={14} /> {blog.publishedDate ? new Date(blog.publishedDate).toLocaleDateString() : "Draft"}</span>
                <span className="flex items-center gap-1"><Clock size={14} /> {blog.readingTime} read</span>
                <span className="flex items-center gap-1"><Eye size={14} /> {blog.views} views</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-base md:text-lg font-medium text-slate-300 italic border-l-4 border-orange-500 pl-4 leading-relaxed">
              "{blog.shortDescription}"
            </p>

            {/* Body */}
            <p className="text-slate-300 text-sm md:text-base leading-relaxed whitespace-pre-line">
              {blog.content}
            </p>

            {/* Comments Preview */}
            <section className="border-t border-slate-700/50 pt-8 mt-12 space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <MessageSquare className="text-orange-400" size={18} /> Reader Comments
              </h3>
              <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-700/30 text-center text-slate-500 text-xs">
                No comments posted yet. Start the conversation!
              </div>
            </section>
          </div>

          {/* Sidebar widget console (col-span-1) */}
          <div className="lg:col-span-1 space-y-6 flex flex-col">
            
            {/* Table of Contents */}
            <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-5">
              <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-1.5">
                <BookOpen size={16} className="text-orange-400" /> Table of Contents
              </h3>
              <div className="space-y-2.5">
                {toc.map((item, idx) => (
                  <Link 
                    key={idx} 
                    href={item.anchor}
                    className="block text-xs text-slate-400 hover:text-orange-500 transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* AI Reading Assistant */}
            <div className="bg-slate-800/50 backdrop-blur-md border border-orange-500/25 rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between shadow-[0_0_30px_rgba(249,115,22,0.15)] min-h-[350px]">
              <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full blur-[80px] pointer-events-none" />
              
              <div className="relative z-10 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-orange-500/20 text-orange-400 rounded-xl">
                        <Sparkles size={20} />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white leading-tight font-sans">AI Reading Assistant</h4>
                        <p className="text-[10px] text-slate-400">Personalized article tools by FlavorMind.</p>
                      </div>
                    </div>
                    <span className="shrink-0 bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider flex items-center gap-1">
                      <Zap size={8} className="fill-amber-400" /> Coming Soon
                    </span>
                  </div>

                  <div className="space-y-3 mt-6">
                    {["Summarize Blog", "Explain This Article", "Recommend Related Articles", "Generate Key Takeaways"].map((act, i) => (
                      <button 
                        key={i}
                        disabled
                        className="w-full flex items-center gap-2 p-2.5 bg-slate-900/60 border border-slate-700/50 rounded-xl text-slate-400 opacity-60 cursor-not-allowed hover:bg-slate-800 transition-colors text-xs font-semibold"
                      >
                        <Sparkles size={12} className="text-orange-400" /> {act}
                      </button>
                    ))}
                  </div>
                </div>

                <button disabled className="w-full py-2.5 bg-slate-900/60 border border-slate-700/50 text-slate-500 rounded-xl text-xs font-bold cursor-not-allowed hover:bg-slate-800 transition-colors mt-6">
                  Extract Recipe Instructions
                </button>
              </div>
            </div>

            {/* Related Blogs list */}
            {related.length > 0 && (
              <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-5">
                <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-1.5">
                  <ThumbsUp size={14} className="text-orange-400" /> Related Stories
                </h3>
                <div className="space-y-4">
                  {related.map((rel) => (
                    <div key={rel.id} className="flex gap-3 items-center">
                      <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-slate-700">
                        <Image src={rel.coverImage} alt={rel.title} fill className="object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <Link href={`/blogs/${rel.id.replace('BLOG-', '')}`} className="text-xs font-semibold text-slate-200 truncate leading-snug hover:text-orange-400 block transition-colors">
                          {rel.title}
                        </Link>
                        <span className="text-[10px] text-slate-500 mt-1 block">{rel.category}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>

      </main>
    </div>
  );
}
