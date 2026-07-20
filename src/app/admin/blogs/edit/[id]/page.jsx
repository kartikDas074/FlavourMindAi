import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { blogs } from "@/data/blogs";
import BlogForm from "@/components/admin/blogs/BlogForm";
import AIBlogAssistant from "@/components/admin/blogs/AIBlogAssistant";

export default async function EditBlogPage({ params }) {
  const { id } = await params;
  const blogId = `BLOG-${id}`;
  const blog = blogs.find(b => b.id === blogId);

  if (!blog) {
    notFound();
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="flex items-center gap-4 mb-4">
        <Link href="/admin/blogs" className="p-2.5 bg-slate-800/80 hover:bg-slate-700 border border-slate-700/50 rounded-xl text-slate-300 hover:text-white transition-colors">
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Edit Blog Post</h1>
          <p className="text-slate-400 mt-1 text-sm">Update your blog article settings or use AI to refine your grammar and tone.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        
        {/* Form panel */}
        <div className="xl:col-span-3">
          <BlogForm initialData={blog} />
        </div>

        {/* AI Assistant panel */}
        <div className="xl:col-span-1">
          <AIBlogAssistant isEditor={true} />
        </div>

      </div>

    </div>
  );
}
