"use client";

import { CheckCircle2, Clock, ChefHat, PackageCheck, Truck, Check } from "lucide-react";

export default function OrderTimeline({ status }) {
  const steps = [
    { key: "pending", label: "Placed", icon: Clock },
    { key: "confirmed", label: "Confirmed", icon: CheckCircle2 },
    { key: "preparing", label: "Preparing", icon: ChefHat },
    { key: "ready", label: "Ready", icon: PackageCheck },
    { key: "out_for_delivery", label: "Out for Delivery", icon: Truck },
    { key: "delivered", label: "Delivered", icon: Check }
  ];

  const currentIdx = steps.findIndex(s => s.key === status) === -1 ? 0 : steps.findIndex(s => s.key === status);
  const isCancelled = status === "cancelled";

  return (
    <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6">
      <h2 className="text-lg font-bold text-white mb-6">Order Progress</h2>
      
      {isCancelled ? (
        <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl flex items-center justify-center gap-2 text-rose-400 font-medium">
          Order was cancelled.
        </div>
      ) : (
        <div className="relative">
          {/* Progress bar background */}
          <div className="absolute top-5 left-8 right-8 h-1 bg-slate-700/50 rounded-full" />
          
          {/* Active progress bar */}
          <div 
            className="absolute top-5 left-8 h-1 bg-orange-500 rounded-full transition-all duration-500" 
            style={{ width: `calc(${currentIdx / (steps.length - 1)} * (100% - 4rem))` }} 
          />

          <div className="flex justify-between relative z-10">
            {steps.map((step, idx) => {
              const isCompleted = idx <= currentIdx;
              const isCurrent = idx === currentIdx;
              
              return (
                <div key={step.key} className="flex flex-col items-center gap-3 w-16">
                  <div 
                    className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                      isCompleted 
                        ? 'bg-orange-500 border-orange-500 text-white shadow-[0_0_15px_rgba(249,115,22,0.4)]' 
                        : 'bg-slate-800 border-slate-600 text-slate-500'
                    } ${isCurrent ? 'ring-4 ring-orange-500/20' : ''}`}
                  >
                    <step.icon size={18} />
                  </div>
                  <span className={`text-[11px] font-medium text-center ${
                    isCompleted ? 'text-slate-200' : 'text-slate-500'
                  }`}>
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
