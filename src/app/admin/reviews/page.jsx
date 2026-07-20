import ReviewSummaryCards from "@/components/admin/reviews/ReviewSummaryCards";
import AIReviewInsightCard from "@/components/admin/reviews/AIReviewInsightCard";
import ReviewFilterToolbar from "@/components/admin/reviews/ReviewFilterToolbar";
import ReviewTable from "@/components/admin/reviews/ReviewTable";
import RecentReviewActivity from "@/components/admin/reviews/RecentReviewActivity";
import { reviews } from "@/data/reviews";
import { Download, RefreshCcw } from "lucide-react";

export default function ReviewsPage() {
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Reviews Management</h1>
          <p className="text-slate-400 mt-1 text-sm">
            Monitor customer feedback and restaurant reputation.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-slate-800/80 hover:bg-slate-700 border border-slate-700/50 rounded-xl text-slate-200 text-sm font-medium transition-all">
            <Download size={16} /> Export Reviews
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-sm font-medium transition-all shadow-[0_0_15px_rgba(249,115,22,0.3)]">
            <RefreshCcw size={16} /> Refresh
          </button>
        </div>
      </div>

      {/* Section 1: Summary Cards */}
      <ReviewSummaryCards reviews={reviews} />

      {/* Main Content Area */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">

        {/* Left Column: Filters and Table */}
        <div className="xl:col-span-3 space-y-6 flex flex-col">
          {/* Section 3: Filter Toolbar */}
          <ReviewFilterToolbar />

          {/* Section 4: Reviews Table */}
          <ReviewTable reviews={reviews} />
        </div>

        {/* Right Column: Sidebar Widgets */}
        <div className="xl:col-span-1 space-y-6 flex flex-col">
          {/* Section 2: AI Review Insights */}
          {/* <div className="flex-1 min-h-[300px]">
            <AIReviewInsightCard />
          </div> */}

          {/* Section 5: Recent Activity */}
          <div className="flex-1 min-h-[350px]">
            <RecentReviewActivity />
          </div>
        </div>
      </div>
    </div>
  );
}
