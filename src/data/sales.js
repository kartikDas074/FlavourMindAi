export const sales = {
  kpis: {
    dailyRevenue: { value: 3450.50, growth: "+12.5%" },
    weeklyRevenue: { value: 24150.00, growth: "+8.2%" },
    monthlyRevenue: { value: 105400.75, growth: "+15.3%" },
    yearlyRevenue: { value: 1264800.00, growth: "+22.1%" },
    totalOrders: { value: 145, growth: "+5.4%" },
    averageOrderValue: { value: 23.79, growth: "+2.1%" },
    refundAmount: { value: 125.50, growth: "-1.5%" },
    discountAmount: { value: 340.00, growth: "+10.0%" },
    aiSavings: { value: 890.00, growth: "+45.2%" }
  },
  orderBreakdown: {
    delivery: 85,
    takeaway: 40,
    dineIn: 20,
    cancelled: 5
  },
  paymentMethods: {
    card: 65,
    bkash: 25,
    cash: 10
  },
  revenueTrend: [
    { name: 'Mon', revenue: 2100, orders: 85 },
    { name: 'Tue', revenue: 2400, orders: 95 },
    { name: 'Wed', revenue: 2200, orders: 90 },
    { name: 'Thu', revenue: 2800, orders: 110 },
    { name: 'Fri', revenue: 3800, orders: 155 },
    { name: 'Sat', revenue: 4200, orders: 180 },
    { name: 'Sun', revenue: 3500, orders: 140 },
  ],
  hourlySales: [
    { time: '10 AM', sales: 120, prepTime: 12 },
    { time: '12 PM', sales: 450, prepTime: 18 },
    { time: '2 PM', sales: 300, prepTime: 14 },
    { time: '4 PM', sales: 200, prepTime: 10 },
    { time: '6 PM', sales: 650, prepTime: 22 },
    { time: '8 PM', sales: 850, prepTime: 25 },
    { time: '10 PM', sales: 350, prepTime: 15 },
  ],
  topSellingFoods: [
    { id: "f3", name: "Truffle Beef Burger", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=150&auto=format&fit=crop", category: "Burgers", orders: 145, revenue: 2463.55, growth: "+18%" },
    { id: "f1", name: "Spicy Tuna Roll", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=150&auto=format&fit=crop", category: "Sushi", orders: 120, revenue: 1558.80, growth: "+12%" },
    { id: "f5", name: "Truffle Mushroom Pasta", image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=150&auto=format&fit=crop", category: "Italian", orders: 95, revenue: 1757.50, growth: "+5%" },
    { id: "f9", name: "Ribeye Steak", image: "https://images.unsplash.com/photo-1546964124-0cce460f38ef?q=80&w=150&auto=format&fit=crop", category: "Steak", orders: 60, revenue: 2100.00, growth: "+8%" }
  ],
  worstSellingFoods: [
    { id: "f10", name: "Caesar Salad", category: "Salads", revenue: 210.00, decline: "-15%", recommendation: "Bundle with pasta" },
    { id: "f12", name: "Iced Latte", category: "Drinks", revenue: 150.00, decline: "-8%", recommendation: "Run a morning promotion" },
    { id: "f14", name: "Guacamole", category: "Mexican", revenue: 90.00, decline: "-20%", recommendation: "Consider removing from menu" }
  ]
};
