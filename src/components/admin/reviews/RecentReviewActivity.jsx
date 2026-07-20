"use client";

import { CheckCircle2, MessageSquare, Star, XCircle, RefreshCw } from "lucide-react";

export default function RecentReviewActivity() {
  const activities = [
    {
      id: 1,
      type: "new_review",
      title: "New 5-Star Review",
      desc: "Michael J. reviewed Truffle Beef Burger",
      time: "2 mins ago",
      icon: Star,
      color: "text-amber-400",
      bg: "bg-amber-500/10"
    },
    {
      id: 2,
      type: "admin_reply",
      title: "Admin Replied",
      desc: "You replied to Isabella's review",
      time: "15 mins ago",
      icon: MessageSquare,
      color: "text-blue-400",
      bg: "bg-blue-500/10"
    },
    {
      id: 3,
      type: "approved",
      title: "Review Approved",
      desc: "System auto-approved 4-star review",
      time: "1 hour ago",
      icon: CheckCircle2,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10"
    },
    {
      id: 4,
      type: "customer_updated",
      title: "Customer Updated Review",
      desc: "James W. changed rating from 3 to 4 stars",
      time: "2 hours ago",
      icon: RefreshCw,
      color: "text-purple-400",
      bg: "bg-purple-500/10"
    },
    {
      id: 5,
      type: "rejected",
      title: "Review Rejected",
      desc: "Admin rejected review for inappropriate content",
      time: "4 hours ago",
      icon: XCircle,
      color: "text-rose-400",
      bg: "bg-rose-500/10"
    }
  ];

  return (
    <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 h-full flex flex-col">
      <h2 className="text-lg font-bold text-white mb-6">Recent Activity</h2>
      
      <div className="flex-1 relative">
        <div className="absolute left-4 top-4 bottom-4 w-px bg-slate-700/50" />
        
        <div className="flex flex-col gap-6 relative z-10">
          {activities.map((activity) => (
            <div key={activity.id} className="flex gap-4">
              <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center border border-slate-700/50 ${activity.bg} ${activity.color} shadow-lg shadow-black/20`}>
                <activity.icon size={14} />
              </div>
              <div className="flex flex-col pt-1">
                <p className="text-sm font-semibold text-slate-200 leading-none mb-1">
                  {activity.title}
                </p>
                <p className="text-xs text-slate-400 mb-1">
                  {activity.desc}
                </p>
                <span className="text-[10px] text-slate-500 font-medium">
                  {activity.time}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
