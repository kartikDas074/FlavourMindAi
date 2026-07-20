import SalesSummaryCards from "@/components/admin/sales/SalesSummaryCards";
import RevenueChart from "@/components/admin/sales/RevenueChart";
import OrdersChart from "@/components/admin/sales/OrdersChart";
import OrderAnalytics from "@/components/admin/sales/OrderAnalytics";
import FoodPerformance from "@/components/admin/sales/FoodPerformance";
import PeakHoursCard from "@/components/admin/sales/PeakHoursCard";
import PaymentAnalytics from "@/components/admin/sales/PaymentAnalytics";
import AIBusinessInsightCard from "@/components/admin/sales/AIBusinessInsightCard";
import CSVAnalyzer from "@/components/admin/sales/CSVAnalyzer";
import { sales } from "@/data/sales";
import { Download, RefreshCcw, FileText } from "lucide-react";

export default function SalesPage() {
  return (
    <div className="p-6 max-w-[1600px] mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Sales Analytics</h1>
          <p className="text-slate-400 mt-1 text-sm">
            Analyze restaurant performance and business growth.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-slate-800/80 hover:bg-slate-700 border border-slate-700/50 rounded-xl text-slate-200 text-sm font-medium transition-all">
            <FileText size={16} /> Export CSV
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-slate-800/80 hover:bg-slate-700 border border-slate-700/50 rounded-xl text-slate-200 text-sm font-medium transition-all">
            <Download size={16} /> Download PDF
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-sm font-medium transition-all shadow-[0_0_15px_rgba(249,115,22,0.3)]">
            <RefreshCcw size={16} /> Refresh
          </button>
        </div>
      </div>

      {/* Section 1: Summary Cards */}
      <SalesSummaryCards kpis={sales.kpis} />

      {/* Grid Layout for Charts & Analytics */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Section 2: Revenue Trend */}
        <div className="xl:col-span-2">
          <RevenueChart trendData={sales.revenueTrend} />
        </div>

        {/* Section 8: AI Business Insights */}
        {/* <div className="xl:col-span-1">
          <AIBusinessInsightCard />
        </div> */}

        {/* Section 2: Orders Trend */}
        <div className="xl:col-span-2">
          <OrdersChart trendData={sales.revenueTrend} />
        </div>

        {/* Section 6: Peak Business Hours */}
        <div className="xl:col-span-1">
          <PeakHoursCard hourlySales={sales.hourlySales} />
        </div>

        {/* Section 3: Order Analytics */}
        <div className="xl:col-span-1">
          <OrderAnalytics breakdown={sales.orderBreakdown} />
        </div>

        {/* Section 7: Payment Analytics */}
        <div className="xl:col-span-1">
          <PaymentAnalytics payments={sales.paymentMethods} />
        </div>

        {/* Section 10: CSV Analyzer */}
        <div className="xl:col-span-1">
          <CSVAnalyzer />
        </div>
      </div>

      {/* Section 4 & 5: Food Performance (Best and Worst Selling) */}
      <div className="mt-6">
        <FoodPerformance topSelling={sales.topSellingFoods} worstSelling={sales.worstSellingFoods} />
      </div>

    </div>
  );
}
