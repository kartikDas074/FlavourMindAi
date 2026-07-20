"use client";

import { DollarSign, Calendar, TrendingUp, ShoppingBag, CreditCard, PieChart, RefreshCcw, Sparkles } from "lucide-react";

export default function SalesSummaryCards({ kpis }) {
  const stats = [
    { title: "Today's Revenue", value: `$${kpis.dailyRevenue.value.toLocaleString()}`, trend: kpis.dailyRevenue.growth, icon: DollarSign, color: "text-emerald-400", bg: "bg-emerald-500/10" },
    { title: "Weekly Revenue", value: `$${kpis.weeklyRevenue.value.toLocaleString()}`, trend: kpis.weeklyRevenue.growth, icon: Calendar, color: "text-blue-400", bg: "bg-blue-500/10" },
    { title: "Monthly Revenue", value: `$${kpis.monthlyRevenue.value.toLocaleString()}`, trend: kpis.monthlyRevenue.growth, icon: TrendingUp, color: "text-purple-400", bg: "bg-purple-500/10" },
    { title: "Total Orders", value: kpis.totalOrders.value, trend: kpis.totalOrders.growth, icon: ShoppingBag, color: "text-orange-400", bg: "bg-orange-500/10" },
    { title: "Average Order Value", value: `$${kpis.averageOrderValue.value.toFixed(2)}`, trend: kpis.averageOrderValue.growth, icon: CreditCard, color: "text-cyan-400", bg: "bg-cyan-500/10" },
    { title: "Profit Margin", value: "32%", trend: "+1.2%", icon: PieChart, color: "text-emerald-400", bg: "bg-emerald-500/10" },
    { title: "Refunds", value: `$${kpis.refundAmount.value.toLocaleString()}`, trend: kpis.refundAmount.growth, icon: RefreshCcw, color: "text-rose-400", bg: "bg-rose-500/10" },
    { title: "AI Savings", value: `$${kpis.aiSavings.value.toLocaleString()}`, trend: kpis.aiSavings.growth, icon: Sparkles, color: "text-amber-400", bg: "bg-amber-500/10" }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, idx) => (
        <div key={idx} className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-5 hover:bg-slate-800 transition-colors group flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <div className={`p-3 rounded-xl ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform duration-300`}>
              <stat.icon size={22} strokeWidth={2} />
            </div>
            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${stat.trend.startsWith('-') ? 'bg-rose-500/10 text-rose-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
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
