"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, Edit, Trash2, Calendar, FileText, ChevronLeft, ChevronRight, MessageSquare, ThumbsUp } from "lucide-react";
import Image from "next/image";

const statusStyles = {
  published: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  draft: "bg-amber-500/10 text-amber-400 border-amber-500/20",
};

export default function BlogTable({ blogs }) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const totalPages = Math.ceil(blogs.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedBlogs = blogs.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-700/50 bg-slate-900/20 text-slate-400 text-xs uppercase tracking-wider">
              <th className="py-4 px-6 font-semibold">Article</th>
              <th className="py-4 px-6 font-semibold">Category</th>
              <th className="py-4 px-6 font-semibold">Status</th>
              <th className="py-4 px-6 font-semibold">Stats</th>
              <th className="py-4 px-6 font-semibold">Published</th>
              <th className="py-4 px-6 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700/50">
            {paginatedBlogs.map((blog) => (
              <tr 
                key={blog.id} 
                className="hover:bg-slate-700/20 transition-colors duration-200 group"
              >
                {/* Article Info */}
                <td className="py-4 px-6">
                  <div className="flex items-center gap-4">
                    <div className="relative w-16 h-10 rounded-lg overflow-hidden border border-slate-700 shrink-0">
                      <Image 
                        src={blog.coverImage} 
                        alt={blog.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-white group-hover:text-orange-400 transition-colors line-clamp-1 max-w-[200px] md:max-w-[300px]">
                        {blog.title}
                      </span>
                      <span className="text-xs text-slate-400 mt-0.5 flex items-center gap-1">
                        By {blog.author} • {blog.readingTime}
                      </span>
                    </div>
                  </div>
                </td>

                {/* Category */}
                <td className="py-4 px-6">
                  <span className="text-xs font-semibold text-orange-400 bg-orange-500/10 px-2.5 py-1 rounded-md border border-orange-500/20">
                    {blog.category}
                  </span>
                </td>

                {/* Status */}
                <td className="py-4 px-6">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold border text-center ${statusStyles[blog.status]}`}>
                    {blog.status.toUpperCase()}
                  </span>
                </td>

                {/* Stats */}
                <td className="py-4 px-6">
                  <div className="flex flex-col gap-1 text-xs text-slate-300">
                    <span className="flex items-center gap-1"><Eye size={12} className="text-slate-400" /> {blog.views} views</span>
                    <span className="flex items-center gap-1"><ThumbsUp size={12} className="text-slate-400" /> {blog.likes} likes</span>
                  </div>
                </td>

                {/* Published Date */}
                <td className="py-4 px-6">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Calendar size={12} />
                    {blog.publishedDate ? new Date(blog.publishedDate).toLocaleDateString() : "Draft"}
                  </div>
                </td>

                {/* Actions */}
                <td className="py-4 px-6 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Link 
                      href={`/admin/blogs/${blog.id.replace('BLOG-', '')}`}
                      className="p-2 bg-slate-700/50 hover:bg-orange-500 hover:text-white rounded-lg text-slate-300 transition-all"
                      title="View Post"
                    >
                      <Eye size={16} />
                    </Link>
                    <Link 
                      href={`/admin/blogs/edit/${blog.id.replace('BLOG-', '')}`}
                      className="p-2 bg-slate-700/50 hover:bg-blue-500 hover:text-white rounded-lg text-slate-300 transition-all"
                      title="Edit Post"
                    >
                      <Edit size={16} />
                    </Link>
                    <button 
                      className="p-2 bg-slate-700/50 hover:bg-rose-500 hover:text-white rounded-lg text-slate-300 transition-all"
                      title="Delete Post"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="border-t border-slate-700/50 p-4 flex items-center justify-between text-sm text-slate-400 bg-slate-900/30">
        <div>Showing {blogs.length === 0 ? 0 : startIndex + 1} to {Math.min(startIndex + itemsPerPage, blogs.length)} of {blogs.length} articles</div>
        <div className="flex items-center gap-1">
          <button 
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="p-2 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={16} />
          </button>
          
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <button 
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors ${
                currentPage === page 
                  ? 'bg-orange-500 text-white shadow-[0_0_10px_rgba(249,115,22,0.3)]' 
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
              }`}
            >
              {page}
            </button>
          ))}

          <button 
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages || totalPages === 0}
            className="p-2 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
