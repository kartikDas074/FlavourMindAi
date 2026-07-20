"use client";

import { CheckCircle2, Package, Truck, CreditCard, XCircle, Clock } from "lucide-react";

export default function RecentActivities() {
  const activities = [
    {
      id: 1,
      type: "order_placed",
      title: "New order placed",
      desc: "Sarah Jenkins placed order #ORD-92841 ($34.42)",
      time: "2 mins ago",
      icon: Package,
      color: "text-blue-400",
      bg: "bg-blue-500/10"
    },
    {
      id: 2,
      type: "kitchen_accepted",
      title: "Kitchen accepted order",
      desc: "Chef Kenji started preparing #ORD-92841",
      time: "1 min ago",
      icon: Clock,
      color: "text-orange-400",
      bg: "bg-orange-500/10"
    },
    {
      id: 3,
      type: "payment_completed",
      title: "Payment completed",
      desc: "Payment of $41.65 received for #ORD-92843 via Card",
      time: "15 mins ago",
      icon: CreditCard,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10"
    },
    {
      id: 4,
      type: "order_delivered",
      title: "Order delivered",
      desc: "Order #ORD-92846 delivered to Table 5",
      time: "45 mins ago",
      icon: CheckCircle2,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10"
    },
    {
      id: 5,
      type: "order_cancelled",
      title: "Order cancelled",
      desc: "Linda Lee cancelled order #ORD-92847",
      time: "1 hour ago",
      icon: XCircle,
      color: "text-rose-400",
      bg: "bg-rose-500/10"
    }
  ];

  return (
    <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 h-full flex flex-col">
      <h2 className="text-lg font-bold text-white mb-6">Recent Activities</h2>
      
      <div className="flex-1 relative">
        {/* Timeline Line */}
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
