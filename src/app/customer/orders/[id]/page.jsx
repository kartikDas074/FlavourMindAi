import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, Bike, CheckCircle, Package, DollarSign, Download, MessageSquare, Sparkles, Zap, Utensils } from "lucide-react";
import { orders } from "@/data/orders";
import Image from "next/image";

export default async function OrderDetailsPage({ params }) {
  const { id } = await params;
  const orderId = `ORD-${id}`;
  const order = orders.find(o => o.orderId === orderId);

  if (!order) {
    notFound();
  }

  const timelineSteps = [
    { label: "Placed", time: "07:30 PM", done: true },
    { label: "Preparing", time: "07:45 PM", done: ["preparing", "ready", "out_for_delivery", "delivered"].includes(order.status) },
    { label: "Out for Delivery", time: "08:10 PM", done: ["out_for_delivery", "delivered"].includes(order.status) },
    { label: "Delivered", time: "08:25 PM", done: order.status === "delivered" }
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-4">
          <Link href="/customer/orders" className="p-2.5 bg-slate-800/80 hover:bg-slate-700 border border-slate-700/50 rounded-xl text-slate-300 hover:text-white transition-colors">
            <ArrowLeft size={18} />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Order {order.orderId}</h1>
            <p className="text-slate-400 mt-1 text-sm">Placed on {new Date(order.createdAt).toLocaleDateString()}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-slate-200 text-sm font-medium hover:bg-slate-700 transition-colors">
            <Download size={16} /> Download Invoice
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-sm font-medium transition-all shadow-[0_0_15px_rgba(249,115,22,0.3)]">
            <Bike size={16} /> Track Live
          </button>
        </div>
      </div>

      {/* Grid: Details vs AI Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side: Timeline, Items & Details (col-span-2) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Order Timeline */}
          <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <Clock className="text-orange-400" size={18} /> Delivery Timeline
            </h3>
            
            <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-6 md:gap-2">
              {/* Connector line (desktop only) */}
              <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-700 -translate-y-1/2 hidden md:block z-0" />
              
              {timelineSteps.map((step, idx) => (
                <div key={idx} className="relative z-10 flex md:flex-col items-center gap-4 md:gap-2 flex-1 w-full">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                    step.done 
                      ? "bg-orange-500 border-orange-400 text-white" 
                      : "bg-slate-900 border-slate-700 text-slate-500"
                  }`}>
                    {step.done ? <CheckCircle size={14} /> : <div className="w-2 h-2 rounded-full bg-slate-700" />}
                  </div>
                  <div className="text-left md:text-center">
                    <span className="block text-sm font-bold text-white">{step.label}</span>
                    <span className="text-xs text-slate-400">{step.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Ordered Items */}
          <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Utensils className="text-orange-400" size={18} /> Ordered Dishes
            </h3>
            
            <div className="divide-y divide-slate-700/50">
              {order.items.map((item, idx) => (
                <div key={idx} className="py-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-slate-900/60 border border-slate-700 flex items-center justify-center text-slate-400 font-bold shrink-0">
                      {item.quantity}x
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-200">{item.foodName}</h4>
                      <p className="text-xs text-slate-500">{item.category}</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-slate-200">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Details split: Payment vs Address */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Payment Summary */}
            <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6">
              <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                <DollarSign className="text-orange-400" size={16} /> Billing Details
              </h3>
              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between text-slate-400"><span>Subtotal</span><span className="text-slate-200">${order.billing.subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between text-slate-400"><span>Delivery Fee</span><span className="text-slate-200">${order.billing.deliveryFee.toFixed(2)}</span></div>
                {order.billing.discount > 0 && (
                  <div className="flex justify-between text-orange-400"><span>AI Discount</span><span>-${order.billing.discount.toFixed(2)}</span></div>
                )}
                <div className="h-px bg-slate-700/50 my-1" />
                <div className="flex justify-between font-bold text-white text-base"><span>Total</span><span className="text-emerald-400">${order.billing.totalAmount.toFixed(2)}</span></div>
              </div>
            </div>

            {/* Delivery Details */}
            <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6">
              <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                <Bike className="text-orange-400" size={16} /> Delivery Address
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                742 Evergreen Terrace, Springfield
              </p>
              {order.notes && (
                <div className="mt-4 p-3 bg-slate-900/40 rounded-xl border border-slate-700/30">
                  <span className="block text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-1">Kitchen Notes</span>
                  <p className="text-xs text-slate-400">"{order.notes}"</p>
                </div>
              )}
            </div>

          </div>

        </div>

        {/* Right Side: AI Assistant (col-span-1) */}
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
                      <h2 className="text-lg font-bold text-white tracking-tight">AI Assistant</h2>
                      <p className="text-xs text-slate-400">FlavorMind live order tracking assistance.</p>
                    </div>
                  </div>
                  <span className="shrink-0 bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                    <Zap size={10} className="fill-amber-400" /> Coming Soon
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-700/50">
                    <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Estimated Delivery</span>
                    <p className="text-sm text-slate-200">Arriving in approx. 12-15 minutes.</p>
                  </div>
                  <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-700/50">
                    <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Recommend Similar Meal</span>
                    <p className="text-sm text-slate-200">Truffle Beef Burger Combo (Save 15% on next order).</p>
                  </div>
                  <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-700/50">
                    <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Rate Food Reminder</span>
                    <p className="text-sm text-slate-200">Rate this meal after delivery to earn 50 FlavorPoints.</p>
                  </div>
                </div>
              </div>

              <button disabled className="w-full py-3 bg-slate-900/60 border border-slate-700/50 text-slate-500 rounded-xl text-xs font-bold cursor-not-allowed hover:bg-slate-800 transition-colors mt-6">
                Connect with Courier
              </button>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
