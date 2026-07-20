"use client";

import { FileText, CheckCircle2, FileEdit, Star, Eye, Users } from "lucide-react";

export default function BlogSummaryCards({ blogs }) {
  const total = blogs.length;
  const published = blogs.filter(b => b.status === "published").length;
  const draft = blogs.filter(b => b.status === "draft").length;
  const featured = blogs.filter(b => b.featured).length;
  const totalViews = blogs.reduce((sum, b) => sum + b.views, 0);
  const totalReaders = Math.round(totalViews * 0.75); // Simulated readers

  const stats = [
    { title: "Total Blogs", value: total, icon: FileText, color: "text-blue-400", bg: "bg-blue-500/10" },
    { title: "Published", value: published, icon: CheckCircle2, color: "text-emerald-400", bg: "bg-emerald-500/10" },
    { title: "Drafts", value: draft, icon: FileEdit, color: "text-amber-400", bg: "bg-amber-500/10" },
    { title: "Featured Blogs", value: featured, icon: Star, color: "text-orange-400", bg: "bg-orange-500/10" },
    { title: "Total Views", value: totalViews.toLocaleString(), icon: Eye, color: "text-cyan-400", bg: "bg-cyan-500/10" },
    { title: "Total Readers", value: totalReaders.toLocaleString(), icon: Users, color: "text-purple-400", bg: "bg-purple-500/10" }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
      {stats.map((stat, idx) => (
        <div key={idx} className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-4 hover:bg-slate-855 transition-all group flex flex-col justify-between">
          <div className="flex justify-between items-center mb-3">
            <div className={`p-2.5 rounded-xl ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform duration-300`}>
              <stat.icon size={18} strokeWidth={2} />
            </div>
          </div>
          <div>
            <h3 className="text-slate-400 text-xs font-medium mb-1 truncate">{stat.title}</h3>
            <p className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-400 transition-all">
              {stat.value}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
