"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, FileText, ShoppingBag, CheckCircle, Clock, XCircle, DollarSign, Search, ChevronDown, Sparkles, Zap } from "lucide-react";
import { orders } from "@/data/orders";

const statusStyles = {
  pending: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  preparing: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  ready: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  out_for_delivery: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  delivered: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  cancelled: "bg-rose-500/10 text-rose-400 border-rose-500/20",
};

export default function OrderHistoryPage() {
  const [statusFilter, setStatusFilter] = useState("");
  
  const totalOrders = orders.length;
  const delivered = orders.filter(o => o.status === "delivered").length;
  const pending = orders.filter(o => o.status === "pending" || o.status === "preparing").length;
  const cancelled = orders.filter(o => o.status === "cancelled").length;
  const totalSpent = orders.reduce((sum, o) => sum + o.billing.totalAmount, 0);

  const stats = [
    { title: "My Orders", value: totalOrders, icon: ShoppingBag, color: "text-blue-400", bg: "bg-blue-500/10" },
    { title: "Delivered", value: delivered, icon: CheckCircle, color: "text-emerald-400", bg: "bg-emerald-500/10" },
    { title: "Pending", value: pending, icon: Clock, color: "text-amber-400", bg: "bg-amber-500/10" },
    { title: "Cancelled", value: cancelled, icon: XCircle, color: "text-rose-400", bg: "bg-rose-500/10" },
  ];

  const filteredOrders = orders.filter(o => {
    return !statusFilter || o.status === statusFilter;
  });

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Order History</h1>
          <p className="text-slate-400 mt-1 text-sm">Track past meals and manage order invoices.</p>
        </div>
        <div className="bg-slate-800/80 border border-slate-700/50 rounded-2xl p-4 flex items-center gap-3">
          <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg"><DollarSign size={18} /></div>
          <div>
            <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider">Total spent</span>
            <span className="text-base font-bold text-slate-200">${totalSpent.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-4 flex items-center gap-4 hover:bg-slate-800 transition-colors">
            <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}><stat.icon size={18} /></div>
            <div>
              <h4 className="text-slate-400 text-xs font-semibold">{stat.title}</h4>
              <p className="text-lg font-bold text-white mt-0.5">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Grid: Orders Table vs AI Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Table & Toolbar (col-span-3) */}
        <div className="lg:col-span-3 space-y-6 flex flex-col">
          
          {/* Toolbar */}
          <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-4 flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Search by Order ID..." 
                className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl py-2 pl-9 pr-4 text-white placeholder-slate-400 focus:outline-none focus:border-orange-500/50 transition-all text-xs"
              />
            </div>
            
            <div className="relative w-full sm:w-auto">
              <select 
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="appearance-none w-full sm:w-48 bg-slate-900/50 border border-slate-700/50 rounded-xl py-2 pl-3 pr-8 text-white text-xs focus:outline-none focus:border-orange-500/50 cursor-pointer"
              >
                <option value="">Status: All</option>
                <option value="delivered">Delivered</option>
                <option value="pending">Pending</option>
                <option value="preparing">Preparing</option>
                <option value="cancelled">Cancelled</option>
              </select>
              <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>
          </div>

          {/* Table */}
          <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-700/50 bg-slate-900/20 text-slate-400 text-xs uppercase tracking-wider">
                    <th className="py-4 px-6 font-semibold">Order ID</th>
                    <th className="py-4 px-6 font-semibold">Date</th>
                    <th className="py-4 px-6 font-semibold">Foods</th>
                    <th className="py-4 px-6 font-semibold">Amount</th>
                    <th className="py-4 px-6 font-semibold">Status</th>
                    <th className="py-4 px-6 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700/50">
                  {filteredOrders.map((order) => (
                    <tr key={order.orderId} className="hover:bg-slate-700/20 transition-colors duration-200">
                      <td className="py-4 px-6 text-sm font-bold text-white">{order.orderId}</td>
                      <td className="py-4 px-6 text-xs text-slate-400">{new Date(order.createdAt).toLocaleDateString()}</td>
                      <td className="py-4 px-6 text-xs text-slate-300 max-w-[200px] truncate">
                        {order.items.map(i => `${i.quantity}x ${i.foodName}`).join(", ")}
                      </td>
                      <td className="py-4 px-6 text-sm font-semibold text-emerald-400">${order.billing.totalAmount.toFixed(2)}</td>
                      <td className="py-4 px-6">
                        <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold border uppercase ${statusStyles[order.status]}`}>
                          {order.status.replace("_", " ")}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link 
                            href={`/customer/orders/${order.orderId.replace("ORD-", "")}`}
                            className="p-2 bg-slate-700/50 hover:bg-orange-500 hover:text-white rounded-lg text-slate-300 transition-all"
                            title="View Track"
                          >
                            <Eye size={14} />
                          </Link>
                          <button 
                            className="p-2 bg-slate-700/50 hover:bg-blue-500 hover:text-white rounded-lg text-slate-300 transition-all"
                            title="Download Invoice"
                          >
                            <FileText size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* AI Insight Card (col-span-1) */}
        <div className="lg:col-span-1">
          <div className="bg-slate-800/50 backdrop-blur-md border border-orange-500/20 rounded-2xl p-6 relative overflow-hidden group h-full flex flex-col shadow-[0_0_30px_rgba(249,115,22,0.15)]">
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-[80px] pointer-events-none" />
            
            <div className="relative z-10 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-orange-500/20 text-orange-400 rounded-xl">
                      <Sparkles size={22} />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-white tracking-tight">AI Insights</h2>
                      <p className="text-xs text-slate-400">Order patterns analyzed by FlavorMind.</p>
                    </div>
                  </div>
                  <span className="shrink-0 bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                    <Zap size={10} className="fill-amber-400" /> Coming Soon
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-700/50">
                    <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Favorite Order Time</span>
                    <p className="text-sm text-slate-200">Fridays around 7:30 PM (Dinner Rush)</p>
                  </div>
                  <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-700/50">
                    <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Favorite Category</span>
                    <p className="text-sm text-slate-200">Main Course (Truffle items preferred)</p>
                  </div>
                  <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-700/50">
                    <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Suggested Combo</span>
                    <p className="text-sm text-slate-200">Truffle Beef Burger + Decadent Lava Cake (Save 10%)</p>
                  </div>
                </div>
              </div>

              <button disabled className="w-full py-3 bg-slate-900/60 border border-slate-700/50 text-slate-500 rounded-xl text-xs font-bold cursor-not-allowed hover:bg-slate-800 transition-colors mt-6">
                Redeem Combo Deal
              </button>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
