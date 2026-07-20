"use client";

import { TrendingUp, TrendingDown, DollarSign, RefreshCw, XCircle } from "lucide-react";

export default function RevenueOverview({ orders }) {
  const totalRevenue = orders.reduce((sum, order) => sum + order.billing.totalAmount, 0);
  const todaysRevenue = totalRevenue; // mock
  const yesterdayRevenue = todaysRevenue * 0.85; // mock
  const weeklyRevenue = todaysRevenue * 6.5; // mock
  const aov = todaysRevenue / (orders.length || 1);
  const refundAmount = orders
    .filter(o => o.paymentStatus === "refunded")
    .reduce((sum, order) => sum + order.billing.totalAmount, 0);
  const cancelledOrders = orders.filter(o => o.status === "cancelled").length;

  const data = [
    { title: "Today's Revenue", value: `$${todaysRevenue.toFixed(2)}`, trend: "+15%", icon: TrendingUp, color: "text-emerald-400" },
    { title: "Yesterday Revenue", value: `$${yesterdayRevenue.toFixed(2)}`, trend: "-2%", icon: TrendingDown, color: "text-rose-400" },
    { title: "Weekly Revenue", value: `$${weeklyRevenue.toFixed(2)}`, trend: "+24%", icon: TrendingUp, color: "text-emerald-400" },
    { title: "Average Order Value", value: `$${aov.toFixed(2)}`, trend: "+5%", icon: DollarSign, color: "text-blue-400" },
    { title: "Refund Amount", value: `$${refundAmount.toFixed(2)}`, trend: "0%", icon: RefreshCw, color: "text-amber-400" },
    { title: "Cancelled Orders", value: cancelledOrders, trend: "-1", icon: XCircle, color: "text-rose-400" }
  ];

  return (
    <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6">
      <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
        <DollarSign className="text-emerald-400" size={20} />
        Revenue Overview
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {data.map((item, idx) => (
          <div key={idx} className="flex flex-col gap-1">
            <div className="flex items-center gap-2 text-slate-400 text-sm font-medium">
              <item.icon size={16} className={item.color} />
              {item.title}
            </div>
            <div className="flex items-baseline gap-3">
              <span className="text-2xl font-bold text-white">{item.value}</span>
              <span className={`text-xs font-semibold ${item.trend.startsWith('-') ? 'text-rose-400' : 'text-emerald-400'}`}>
                {item.trend}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
