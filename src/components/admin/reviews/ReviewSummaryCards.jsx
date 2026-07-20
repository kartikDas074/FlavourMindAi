"use client";

import { MessageSquare, Star, ThumbsUp, ThumbsDown, Clock, Brain } from "lucide-react";

export default function ReviewSummaryCards({ reviews }) {
  const totalReviews = reviews.length;
  const avgRating = (reviews.reduce((sum, r) => sum + r.rating, 0) / (totalReviews || 1)).toFixed(1);
  const positive = reviews.filter(r => r.sentiment === 'positive').length;
  const negative = reviews.filter(r => r.sentiment === 'negative').length;
  const pending = reviews.filter(r => r.status === 'pending').length;
  const aiScore = 92; // Mock AI score

  const stats = [
    { title: "Total Reviews", value: totalReviews, trend: "+12%", icon: MessageSquare, color: "text-blue-400", bg: "bg-blue-500/10" },
    { title: "Average Rating", value: avgRating, trend: "+0.2", icon: Star, color: "text-amber-400", bg: "bg-amber-500/10" },
    { title: "Positive Reviews", value: positive, trend: "+15%", icon: ThumbsUp, color: "text-emerald-400", bg: "bg-emerald-500/10" },
    { title: "Negative Reviews", value: negative, trend: "-5%", icon: ThumbsDown, color: "text-rose-400", bg: "bg-rose-500/10" },
    { title: "Pending Moderation", value: pending, trend: "-2", icon: Clock, color: "text-orange-400", bg: "bg-orange-500/10" },
    { title: "AI Sentiment Score", value: `${aiScore}/100`, trend: "+4 pts", icon: Brain, color: "text-purple-400", bg: "bg-purple-500/10" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-4">
      {stats.map((stat, idx) => (
        <div key={idx} className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-5 hover:bg-slate-800 transition-colors group flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <div className={`p-3 rounded-xl ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform duration-300`}>
              <stat.icon size={22} strokeWidth={2} />
            </div>
            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${stat.trend.startsWith('-') && idx !== 3 && idx !== 4 ? 'bg-rose-500/10 text-rose-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
              {stat.trend}
            </span>
          </div>
          <div>
            <h3 className="text-slate-400 text-sm font-medium mb-1">{stat.title}</h3>
            <p className="text-2xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-400 transition-all">
              {stat.value}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
