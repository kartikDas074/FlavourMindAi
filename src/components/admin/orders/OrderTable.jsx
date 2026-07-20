"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Eye, 
  FileText, 
  Trash2, 
  MoreVertical,
  Clock,
  CreditCard,
  Banknote,
  Smartphone,
  ShoppingBag,
  CheckCircle,
  XCircle,
  MessageSquare
} from "lucide-react";
import Image from "next/image";

const statusStyles = {
  pending: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  preparing: "bg-orange-500/10 text-orange-400 border-orange-500/20 animate-pulse",
  ready: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  out_for_delivery: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20 shadow-[0_0_10px_rgba(6,182,212,0.3)]",
  delivered: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.3)]",
  cancelled: "bg-rose-500/10 text-rose-400 border-rose-500/20",
};

const formatStatus = (status) => {
  return status.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
};

const paymentMethodIcons = {
  "Card": CreditCard,
  "Cash on Delivery": Banknote,
  "Bkash": Smartphone,
};

const paymentStatusStyles = {
  paid: "bg-emerald-500/10 text-emerald-400",
  pending: "bg-amber-500/10 text-amber-400",
  refunded: "bg-slate-500/10 text-slate-400",
};

export default function OrderTable({ orders }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [openMenuId, setOpenMenuId] = useState(null);
  const itemsPerPage = 5;

  const totalPages = Math.ceil(orders.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedOrders = orders.slice(startIndex, startIndex + itemsPerPage);

  const toggleMenu = (id) => {
    if (openMenuId === id) setOpenMenuId(null);
    else setOpenMenuId(id);
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-700/50 bg-slate-900/20 text-slate-400 text-xs uppercase tracking-wider">
              <th className="py-4 px-6 font-semibold">Order ID & Time</th>
              <th className="py-4 px-6 font-semibold">Customer</th>
              <th className="py-4 px-6 font-semibold">Items</th>
              <th className="py-4 px-6 font-semibold">Total</th>
              <th className="py-4 px-6 font-semibold">Type & Payment</th>
              <th className="py-4 px-6 font-semibold">Status</th>
              <th className="py-4 px-6 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700/50">
            {paginatedOrders.map((order) => {
              const PayIcon = paymentMethodIcons[order.paymentMethod] || CreditCard;
              
              return (
                <tr 
                  key={order.orderId} 
                  className="hover:bg-slate-700/20 transition-colors duration-200 group"
                >
                  {/* Order ID & Time */}
                  <td className="py-4 px-6">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-white mb-1 group-hover:text-orange-400 transition-colors">
                        {order.orderId}
                      </span>
                      <div className="flex items-center gap-1 text-xs text-slate-400">
                        <Clock size={12} />
                        {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  </td>

                  {/* Customer */}
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="relative w-8 h-8 rounded-full overflow-hidden border border-slate-600">
                        <Image 
                          src={order.customer.avatar} 
                          alt={order.customer.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-slate-200">{order.customer.name}</span>
                        <span className="text-xs text-slate-400">{order.customer.phone}</span>
                      </div>
                    </div>
                  </td>

                  {/* Items */}
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2 text-sm text-slate-300">
                      <ShoppingBag size={14} className="text-slate-400" />
                      {order.items.reduce((sum, item) => sum + item.quantity, 0)} items
                    </div>
                    <div className="text-xs text-slate-500 mt-1 truncate max-w-[150px]">
                      {order.items.map(i => i.foodName).join(', ')}
                    </div>
                  </td>

                  {/* Total */}
                  <td className="py-4 px-6">
                    <span className="text-sm font-bold text-emerald-400">
                      ${order.billing.totalAmount.toFixed(2)}
                    </span>
                  </td>

                  {/* Type & Payment */}
                  <td className="py-4 px-6">
                    <div className="flex flex-col gap-1.5">
                      <span className="text-xs font-medium text-slate-300 bg-slate-700/50 w-fit px-2 py-0.5 rounded-md">
                        {order.orderType}
                      </span>
                      <div className="flex items-center gap-1.5 text-xs">
                        <PayIcon size={12} className="text-slate-400" />
                        <span className={`px-1.5 py-0.5 rounded-sm font-medium ${paymentStatusStyles[order.paymentStatus]}`}>
                          {order.paymentStatus.toUpperCase()}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Status */}
                  <td className="py-4 px-6">
                    <div className="flex flex-col gap-1.5">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold border text-center ${statusStyles[order.status]}`}>
                        {formatStatus(order.status)}
                      </span>
                      {order.status !== 'delivered' && order.status !== 'cancelled' && (
                        <span className="text-[10px] text-slate-400 text-center flex items-center justify-center gap-1">
                          <Clock size={10} /> {order.estimatedDeliveryTime}
                        </span>
                      )}
                    </div>
                  </td>

                  {/* Actions */}
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link 
                        href={`/admin/orders/${order.orderId.replace('ORD-', '')}`}
                        className="p-2 bg-slate-700/50 hover:bg-orange-500 hover:text-white rounded-lg text-slate-300 transition-all"
                        title="View Details"
                      >
                        <Eye size={16} />
                      </Link>
                      <button 
                        className="p-2 bg-slate-700/50 hover:bg-blue-500 hover:text-white rounded-lg text-slate-300 transition-all"
                        title="Invoice"
                      >
                        <FileText size={16} />
                      </button>
                      <div className="relative">
                        <button 
                          onClick={() => toggleMenu(order.orderId)}
                          className="p-2 bg-slate-700/50 hover:bg-slate-600 rounded-lg text-slate-300 transition-all"
                          title="More Actions"
                        >
                          <MoreVertical size={16} />
                        </button>
                        
                        {openMenuId === order.orderId && (
                          <div className="absolute right-0 top-full mt-2 w-48 bg-slate-800 border border-slate-700 rounded-xl shadow-xl z-50 overflow-hidden text-left animate-in fade-in zoom-in duration-200">
                            <button 
                              onClick={() => setOpenMenuId(null)}
                              className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-emerald-400 hover:bg-slate-700/50 transition-colors"
                            >
                              <CheckCircle size={14} /> Mark Delivered
                            </button>
                            <button 
                              onClick={() => setOpenMenuId(null)}
                              className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-700/50 transition-colors"
                            >
                              <MessageSquare size={14} /> Contact Customer
                            </button>
                            <div className="h-px bg-slate-700/50 w-full my-1"></div>
                            <button 
                              onClick={() => setOpenMenuId(null)}
                              className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-rose-400 hover:bg-rose-500/10 transition-colors"
                            >
                              <XCircle size={14} /> Cancel Order
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      
      {/* Pagination Footer */}
      <div className="border-t border-slate-700/50 p-4 flex items-center justify-between text-sm text-slate-400 bg-slate-900/30">
        <div>Showing {orders.length === 0 ? 0 : startIndex + 1} to {Math.min(startIndex + itemsPerPage, orders.length)} of {orders.length} orders</div>
        <div className="flex items-center gap-1">
          <button 
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Prev
          </button>
          
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <button 
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`px-3 py-1 rounded-md transition-colors ${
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
            className="px-3 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
