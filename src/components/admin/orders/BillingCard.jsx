"use client";

import { Receipt, CreditCard, CheckCircle2, Clock } from "lucide-react";

export default function BillingCard({ billing, paymentMethod, paymentStatus }) {
  const isPaid = paymentStatus === "paid";

  return (
    <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 flex flex-col h-full">
      <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
        <Receipt className="text-orange-400" size={20} />
        Payment Summary
      </h3>
      
      <div className="flex-1 flex flex-col gap-3 text-sm mb-6">
        <div className="flex justify-between items-center text-slate-300">
          <span>Subtotal</span>
          <span className="font-medium">${billing.subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between items-center text-slate-400">
          <span>VAT (8%)</span>
          <span className="font-medium">${billing.tax.toFixed(2)}</span>
        </div>
        <div className="flex justify-between items-center text-slate-400">
          <span>Delivery Fee</span>
          <span className="font-medium">${billing.deliveryFee.toFixed(2)}</span>
        </div>
        {billing.couponDiscount > 0 && (
          <div className="flex justify-between items-center text-emerald-400">
            <span>Coupon Discount</span>
            <span className="font-medium">-${billing.couponDiscount.toFixed(2)}</span>
          </div>
        )}
        {billing.aiDiscount > 0 && (
          <div className="flex justify-between items-center text-amber-400">
            <span>AI Discount</span>
            <span className="font-medium">-${billing.aiDiscount.toFixed(2)}</span>
          </div>
        )}
        
        <div className="h-px bg-slate-700/50 my-2" />
        
        <div className="flex justify-between items-center">
          <span className="text-slate-200 font-bold">Grand Total</span>
          <span className="text-2xl font-bold text-white">${billing.totalAmount.toFixed(2)}</span>
        </div>
      </div>

      <div className="bg-slate-900/30 rounded-xl p-4 border border-slate-700/30">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Payment Method</span>
          <div className="flex items-center gap-1.5 text-sm text-slate-200 font-medium">
            <CreditCard size={16} className="text-slate-400" />
            {paymentMethod}
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Transaction Status</span>
          <div className={`flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-bold ${
            isPaid ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
          }`}>
            {isPaid ? <CheckCircle2 size={12} /> : <Clock size={12} />}
            {paymentStatus.toUpperCase()}
          </div>
        </div>
      </div>
    </div>
  );
}
