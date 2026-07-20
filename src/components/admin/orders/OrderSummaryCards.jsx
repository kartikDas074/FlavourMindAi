"use client";

import { 
  DollarSign, 
  ShoppingBag, 
  ChefHat, 
  Truck, 
  CheckCircle2, 
  Sparkles 
} from "lucide-react";

export default function OrderSummaryCards({ orders }) {
  // Calculate dynamic stats
  const totalRevenue = orders.reduce((sum, order) => sum + order.billing.totalAmount, 0);
  const todaysOrders = orders.length;
  const kitchenActive = orders.filter(o => o.status === "preparing").length;
  const pendingDeliveries = orders.filter(o => o.status === "out_for_delivery").length;
  const completedOrders = orders.filter(o => o.status === "delivered").length;
  const aiSavings = orders.reduce((sum, order) => sum + order.billing.aiDiscount, 0);

  const stats = [
    {
      title: "Total Revenue Today",
      value: `$${totalRevenue.toFixed(2)}`,
      growth: "+12.5%",
      isPositive: true,
      icon: DollarSign,
      color: "text-emerald-400",
      bg: "bg-emerald-400/10",
    },
    {
      title: "Today's Orders",
      value: todaysOrders,
      growth: "+5.2%",
      isPositive: true,
      icon: ShoppingBag,
      color: "text-blue-400",
      bg: "bg-blue-400/10",
    },
    {
      title: "Kitchen Active",
      value: kitchenActive,
      growth: "-2.1%",
      isPositive: false,
      icon: ChefHat,
      color: "text-orange-400",
      bg: "bg-orange-400/10",
    },
    {
      title: "Pending Deliveries",
      value: pendingDeliveries,
      growth: "+8.4%",
      isPositive: true,
      icon: Truck,
      color: "text-purple-400",
      bg: "bg-purple-400/10",
    },
    {
      title: "Completed Orders",
      value: completedOrders,
      growth: "+15.3%",
      isPositive: true,
      icon: CheckCircle2,
      color: "text-emerald-400",
      bg: "bg-emerald-400/10",
    },
    {
      title: "AI Discount Savings",
      value: `$${aiSavings.toFixed(2)}`,
      growth: "+22.1%",
      isPositive: true,
      icon: Sparkles,
      color: "text-amber-400",
      bg: "bg-amber-400/10",
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {stats.map((stat, idx) => (
        <div 
          key={idx} 
          className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-5 flex flex-col justify-between hover:bg-slate-800 transition-colors duration-300"
        >
          <div className="flex justify-between items-start mb-4">
            <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
              <stat.icon size={22} strokeWidth={2} />
            </div>
            <span 
              className={`text-xs font-semibold px-2 py-1 rounded-full ${
                stat.isPositive ? 'bg-emerald-400/10 text-emerald-400' : 'bg-rose-400/10 text-rose-400'
              }`}
            >
              {stat.growth}
            </span>
          </div>
          <div>
            <h3 className="text-slate-400 text-sm font-medium mb-1">{stat.title}</h3>
            <p className="text-2xl font-bold text-white">{stat.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
