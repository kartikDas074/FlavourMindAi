import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Printer, Download, CheckCircle2, MessageSquare, ChefHat, StickyNote, Activity, Eye } from "lucide-react";
import { orders } from "@/data/orders";
import OrderTimeline from "@/components/admin/orders/OrderTimeline";
import CustomerCard from "@/components/admin/orders/CustomerCard";
import DeliveryCard from "@/components/admin/orders/DeliveryCard";
import BillingCard from "@/components/admin/orders/BillingCard";
import AILogisticsPanel from "@/components/admin/orders/AILogisticsPanel";
import Image from "next/image";

export default async function OrderDetailsPage({ params }) {
  const { id } = await params;
  const orderId = `ORD-${id}`;
  const order = orders.find((o) => o.orderId === orderId);

  if (!order) {
    notFound();
  }

  const statusStyles = {
    pending: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    preparing: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    ready: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    out_for_delivery: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    delivered: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    cancelled: "bg-rose-500/10 text-rose-400 border-rose-500/20",
  };

  const paymentStatusStyles = {
    paid: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    pending: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    refunded: "bg-slate-500/10 text-slate-400 border-slate-500/20",
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      
      {/* Header Actions */}
      <div className="flex items-center gap-2 mb-2">
        <Link href="/admin/orders" className="p-2 bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700/50 rounded-xl text-slate-400 transition-colors">
          <ArrowLeft size={18} />
        </Link>
        <h1 className="text-2xl font-bold text-white tracking-tight ml-2">Order {order.orderId}</h1>
        <span className={`px-3 py-1 ml-4 rounded-full text-xs font-bold border ${statusStyles[order.status]}`}>
          {order.status.replace('_', ' ').toUpperCase()}
        </span>
        <span className={`px-3 py-1 rounded-full text-xs font-bold border ${paymentStatusStyles[order.paymentStatus]}`}>
          {order.paymentStatus.toUpperCase()}
        </span>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="flex flex-col gap-1 text-sm text-slate-400">
          <span>Created: {new Date(order.createdAt).toLocaleString()}</span>
          <span>Estimated Delivery: {order.estimatedDeliveryTime}</span>
        </div>
        
        <div className="flex flex-wrap items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-800/80 hover:bg-slate-700 border border-slate-700/50 rounded-xl text-slate-200 text-sm font-medium transition-all">
            <Printer size={16} /> Print
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-800/80 hover:bg-slate-700 border border-slate-700/50 rounded-xl text-slate-200 text-sm font-medium transition-all">
            <Download size={16} /> Receipt
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-800/80 hover:bg-slate-700 border border-slate-700/50 rounded-xl text-slate-200 text-sm font-medium transition-all">
            <MessageSquare size={16} /> Contact
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-sm font-medium transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)]">
            <CheckCircle2 size={16} /> Mark Delivered
          </button>
        </div>
      </div>

      {/* Section 1: Order Progress */}
      <OrderTimeline status={order.status} />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Left Column (Main Details) */}
        <div className="xl:col-span-2 space-y-6">
          
          {/* Section 4: Order Items */}
          <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-6">Order Items</h3>
            <div className="space-y-4">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex gap-4 p-4 bg-slate-900/30 rounded-xl border border-slate-700/30">
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden border border-slate-700/50 shrink-0">
                    <Image src={item.image} alt={item.foodName} fill className="object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-center">
                    <div className="flex justify-between items-start">
                      <h4 className="text-base font-bold text-slate-200">{item.foodName}</h4>
                      <span className="text-emerald-400 font-bold">${item.subtotal.toFixed(2)}</span>
                    </div>
                    <div className="text-sm text-slate-400 mt-1">
                      {item.quantity} x ${item.unitPrice.toFixed(2)}
                    </div>
                    {item.customizationNotes && (
                      <div className="mt-2 text-xs text-amber-400 bg-amber-500/10 px-2 py-1 rounded-md inline-block w-fit border border-amber-500/20">
                        Note: {item.customizationNotes}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 5: Kitchen Information & Section 7, 8: Notes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {order.assignedChef ? (
              <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <ChefHat className="text-orange-400" size={20} /> Kitchen Information
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between border-b border-slate-700/50 pb-2">
                    <span className="text-slate-400">Assigned Chef</span>
                    <span className="text-slate-200 font-medium">{order.assignedChef.name}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-700/50 pb-2">
                    <span className="text-slate-400">Station</span>
                    <span className="text-slate-200 font-medium">{order.assignedChef.station}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-700/50 pb-2">
                    <span className="text-slate-400">Est. Cooking Time</span>
                    <span className="text-slate-200 font-medium">{order.assignedChef.estimatedCookingTime}</span>
                  </div>
                  <div className="flex justify-between pb-2">
                    <span className="text-slate-400">Priority Level</span>
                    <span className={`font-bold ${order.assignedChef.priorityLevel === 'High' ? 'text-rose-400' : 'text-blue-400'}`}>
                      {order.assignedChef.priorityLevel}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 flex flex-col items-center justify-center text-slate-500">
                <ChefHat size={32} className="mb-2 opacity-50" />
                <p className="text-sm font-medium">No chef assigned yet</p>
              </div>
            )}

            <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <StickyNote className="text-blue-400" size={20} /> Staff Notes
              </h3>
              <textarea 
                className="w-full h-32 bg-slate-900/50 border border-slate-700/50 rounded-xl p-3 text-sm text-slate-300 placeholder-slate-500 focus:outline-none focus:border-orange-500/50 resize-none"
                placeholder="Add internal notes here... (Visible to staff only)"
                defaultValue=""
              />
              <button className="mt-3 w-full py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 text-sm font-medium rounded-lg transition-colors">
                Save Note
              </button>
            </div>
          </div>

          {/* Section 10: Activity Timeline */}
          <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <Activity className="text-purple-400" size={20} /> Order Activity Timeline
            </h3>
            
            <div className="relative pl-6 space-y-6">
              {/* Timeline Line */}
              <div className="absolute left-[11px] top-2 bottom-2 w-px bg-slate-700/50" />
              
              <div className="relative z-10 flex gap-4">
                <div className="absolute -left-6 w-3 h-3 bg-emerald-500 rounded-full ring-4 ring-slate-800 mt-1.5" />
                <div>
                  <p className="text-sm font-bold text-slate-200">Order Placed</p>
                  <p className="text-xs text-slate-400">{new Date(order.createdAt).toLocaleString()}</p>
                </div>
              </div>
              
              <div className="relative z-10 flex gap-4">
                <div className={`absolute -left-6 w-3 h-3 rounded-full ring-4 ring-slate-800 mt-1.5 ${order.status !== 'pending' ? 'bg-emerald-500' : 'bg-slate-600'}`} />
                <div>
                  <p className="text-sm font-bold text-slate-200">Order Confirmed</p>
                  <p className="text-xs text-slate-400">System verified</p>
                </div>
              </div>

              <div className="relative z-10 flex gap-4">
                <div className={`absolute -left-6 w-3 h-3 rounded-full ring-4 ring-slate-800 mt-1.5 ${['preparing', 'ready', 'out_for_delivery', 'delivered'].includes(order.status) ? 'bg-orange-500' : 'bg-slate-600'}`} />
                <div>
                  <p className="text-sm font-bold text-slate-200">Kitchen Accepted</p>
                  <p className="text-xs text-slate-400">Order sent to kitchen</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (Sidebar) */}
        <div className="xl:col-span-1 space-y-6 flex flex-col">
          
          {/* Section 2: Customer Profile */}
          <CustomerCard customer={order.customer} />

          {/* Section 3: Delivery / Logistics */}
          <DeliveryCard order={order} />

          {/* Section 6: Payment Summary */}
          <BillingCard 
            billing={order.billing} 
            paymentMethod={order.paymentMethod}
            paymentStatus={order.paymentStatus} 
          />

          {/* Section 11: AI Logistics */}
          <div className="min-h-[250px]">
            <AILogisticsPanel />
          </div>

          {/* Section 9: Related Orders */}
          <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6">
            <h3 className="text-base font-bold text-white mb-4">Previous Orders (Customer)</h3>
            <div className="space-y-3">
              {[1, 2].map((i) => (
                <div key={i} className="flex justify-between items-center p-3 bg-slate-900/30 rounded-xl border border-slate-700/30">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-bold text-slate-300">ORD-892{i}3</span>
                    <span className="text-[10px] text-slate-500">Oct {20 - i}, 2023</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-emerald-400">$24.50</span>
                    <button className="text-slate-400 hover:text-white transition-colors">
                      <Eye size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
