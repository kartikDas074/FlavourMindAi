"use client";

import { MapPin, Navigation, Bike, Clock, FileText, Utensils, Package } from "lucide-react";

export default function DeliveryCard({ order }) {
  const isDineIn = order.orderType === "Dine In";
  const isTakeaway = order.orderType === "Takeaway";

  if (isDineIn) {
    return (
      <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 flex flex-col h-full">
        <h3 className="text-lg font-bold text-white mb-6">Dine In Details</h3>
        <div className="flex-1 flex flex-col items-center justify-center p-6 border-2 border-dashed border-slate-700/50 rounded-xl bg-slate-900/20">
          <Utensils size={48} className="text-orange-500 mb-4 opacity-80" />
          <span className="text-slate-400 text-sm font-medium mb-1">Assigned Table</span>
          <span className="text-4xl font-bold text-white">Table {order.tableNumber || "TBD"}</span>
        </div>
      </div>
    );
  }

  if (isTakeaway) {
    return (
      <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 flex flex-col h-full">
        <h3 className="text-lg font-bold text-white mb-6">Takeaway Details</h3>
        <div className="flex-1 flex flex-col items-center justify-center p-6 border-2 border-dashed border-slate-700/50 rounded-xl bg-slate-900/20">
          <Package size={48} className="text-orange-500 mb-4 opacity-80" />
          <span className="text-slate-400 text-sm font-medium mb-1">Pickup Time</span>
          <span className="text-2xl font-bold text-white">{order.estimatedDeliveryTime}</span>
        </div>
      </div>
    );
  }

  // Delivery
  return (
    <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 flex flex-col h-full">
      <h3 className="text-lg font-bold text-white mb-4">Delivery Information</h3>
      
      {/* Map Placeholder */}
      <div className="w-full h-32 bg-slate-900/50 rounded-xl border border-slate-700/50 mb-6 overflow-hidden relative group">
        <div className="absolute inset-0 bg-slate-800/80 flex flex-col items-center justify-center">
          <MapPin size={24} className="text-slate-400 mb-2" />
          <span className="text-xs text-slate-500 font-medium">Map View Unavailable</span>
        </div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      </div>

      <div className="space-y-4 text-sm">
        <div className="flex gap-3">
          <MapPin size={18} className="text-orange-400 shrink-0 mt-0.5" />
          <div className="flex flex-col">
            <span className="text-slate-400 text-xs font-medium">Delivery Address</span>
            <span className="text-slate-200 font-medium">{order.customer.deliveryAddress}</span>
          </div>
        </div>

        {order.assignedRider ? (
          <div className="flex gap-3">
            <Bike size={18} className="text-blue-400 shrink-0 mt-0.5" />
            <div className="flex flex-col w-full">
              <span className="text-slate-400 text-xs font-medium">Assigned Rider</span>
              <div className="flex justify-between items-center w-full">
                <span className="text-slate-200 font-medium">{order.assignedRider.name}</span>
                <span className="text-xs text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-full font-semibold">
                  {order.assignedRider.distance} away
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex gap-3">
            <Bike size={18} className="text-slate-500 shrink-0 mt-0.5" />
            <div className="flex flex-col">
              <span className="text-slate-400 text-xs font-medium">Assigned Rider</span>
              <span className="text-slate-500 italic">Waiting for rider assignment...</span>
            </div>
          </div>
        )}

        <div className="flex gap-3">
          <Clock size={18} className="text-emerald-400 shrink-0 mt-0.5" />
          <div className="flex flex-col">
            <span className="text-slate-400 text-xs font-medium">Estimated Arrival</span>
            <span className="text-slate-200 font-medium">{order.estimatedDeliveryTime}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
