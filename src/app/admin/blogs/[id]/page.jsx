import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Edit, Calendar, Eye, ThumbsUp, Sparkles, Clock, User } from "lucide-react";
import { blogs } from "@/data/blogs";
import Image from "next/image";

export default async function BlogDetailsPage({ params }) {
  const { id } = await params;
  const blogId = `BLOG-${id}`;
  const blog = blogs.find(b => b.id === blogId);

  if (!blog) {
    notFound();
  }

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      
      {/* Header Actions */}
      <div className="flex items-center justify-between gap-4 mb-4">
        <Link href="/admin/blogs" className="flex items-center gap-2 px-3 py-2 bg-slate-800/80 hover:bg-slate-700 border border-slate-700/50 rounded-xl text-slate-300 hover:text-white transition-colors text-xs font-semibold">
          <ArrowLeft size={14} /> Back to Blogs
        </Link>
        
        <Link href={`/admin/blogs/edit/${id}`} className="flex items-center gap-2 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-xs font-semibold transition-all shadow-[0_0_15px_rgba(249,115,22,0.3)]">
          <Edit size={14} /> Edit Article
        </Link>
      </div>

      {/* Main Blog Card */}
      <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl overflow-hidden">
        
        {/* Cover */}
        <div className="relative w-full aspect-video md:h-96">
          <Image src={blog.coverImage} alt={blog.title} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
          
          <div className="absolute bottom-6 left-6 right-6">
            <span className="text-xs font-bold text-orange-400 bg-orange-500/10 px-3 py-1 rounded-full border border-orange-500/20 backdrop-blur-sm">
              {blog.category}
            </span>
            <h1 className="text-2xl md:text-4xl font-extrabold text-white mt-3 leading-tight tracking-tight">
              {blog.title}
            </h1>
          </div>
        </div>

        {/* Content & Metadata */}
        <div className="p-6 md:p-8 space-y-6">
          
          {/* Metadata Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-700/50 pb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-700/80 border border-slate-600 flex items-center justify-center text-slate-200">
                <User size={18} />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-slate-200">{blog.author}</span>
                <span className="text-[11px] text-slate-400">Author</span>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs text-slate-400 font-medium">
              <div className="flex items-center gap-1"><Calendar size={14} /> {blog.publishedDate ? new Date(blog.publishedDate).toLocaleDateString() : "Draft"}</div>
              <div className="flex items-center gap-1"><Clock size={14} /> {blog.readingTime} read</div>
              <div className="flex items-center gap-1"><Eye size={14} /> {blog.views} views</div>
              <div className="flex items-center gap-1"><ThumbsUp size={14} /> {blog.likes} likes</div>
            </div>
          </div>

          {/* Short description */}
          <p className="text-lg font-medium text-slate-300 border-l-4 border-orange-500 pl-4 italic">
            "{blog.shortDescription}"
          </p>

          {/* Full content */}
          <p className="text-slate-300 leading-relaxed whitespace-pre-line text-sm md:text-base">
            {blog.content}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-700/50">
            {blog.tags.map((tag, i) => (
              <span key={i} className="text-xs bg-slate-900/60 border border-slate-700/50 text-slate-400 px-3 py-1 rounded-lg">
                #{tag}
              </span>
            ))}
          </div>

        </div>

      </div>

      {/* AI Content Suggestions widget */}
      <div className="bg-slate-800/50 backdrop-blur-md border border-orange-500/20 rounded-2xl p-6 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-48 h-48 bg-orange-500/5 rounded-full blur-[60px] pointer-events-none" />
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-orange-500/20 text-orange-400 rounded-xl">
              <Sparkles size={20} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">AI Content Optimization Suggestions</h3>
              <p className="text-xs text-slate-400 mt-0.5">Automated suggestions for improving readability and ranking.</p>
            </div>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">Coming Soon</span>
        </div>
        
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-700/50">
            <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Target Keyword Focus</span>
            <p className="text-sm text-slate-300">Add the keyword "truffle butter seasoning" 2 more times to rank better.</p>
          </div>
          <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-700/50">
            <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Grammar & Tone</span>
            <p className="text-sm text-slate-300">Tone is perfect (Informative culinary style). No spelling errors detected.</p>
          </div>
        </div>
      </div>

    </div>
  );
}
