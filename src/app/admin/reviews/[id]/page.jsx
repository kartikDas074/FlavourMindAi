import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Trash2, CheckCircle, XCircle } from "lucide-react";
import { reviews } from "@/data/reviews";
import ReviewDetailsCard from "@/components/admin/reviews/ReviewDetailsCard";
import AIReviewAnalysis from "@/components/admin/reviews/AIReviewAnalysis";
import AdminReplyPanel from "@/components/admin/reviews/AdminReplyPanel";

export default async function ReviewDetailsPage({ params }) {
  const { id } = await params;
  const reviewId = `REV-${id}`;
  const review = reviews.find((r) => r.id === reviewId);

  if (!review) {
    notFound();
  }

  const statusStyles = {
    approved: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    pending: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    rejected: "bg-rose-500/10 text-rose-400 border-rose-500/20",
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      
      {/* Header Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-4">
          <Link href="/admin/reviews" className="p-2 bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700/50 rounded-xl text-slate-400 transition-colors">
            <ArrowLeft size={18} />
          </Link>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-white tracking-tight">Review {review.id}</h1>
              <span className={`px-3 py-1 rounded-full text-xs font-bold border uppercase tracking-wider ${statusStyles[review.status]}`}>
                {review.status}
              </span>
            </div>
            <p className="text-sm text-slate-400 mt-1">
              Submitted on {new Date(review.createdAt).toLocaleString()}
            </p>
          </div>
        </div>
        
        <div className="flex flex-wrap items-center gap-2">
          {review.status !== 'approved' && (
            <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-sm font-medium transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)]">
              <CheckCircle size={16} /> Approve
            </button>
          )}
          {review.status !== 'rejected' && (
            <button className="flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-sm font-medium transition-all shadow-[0_0_15px_rgba(245,158,11,0.3)]">
              <XCircle size={16} /> Reject
            </button>
          )}
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-800/80 hover:bg-rose-500/20 border border-slate-700/50 hover:border-rose-500/50 hover:text-rose-400 rounded-xl text-slate-300 text-sm font-medium transition-all">
            <Trash2 size={16} /> Delete
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Left Column (Main Details & Reply) */}
        <div className="xl:col-span-2 space-y-6 flex flex-col">
          {/* Section: Details */}
          <div className="flex-1">
            <ReviewDetailsCard review={review} />
          </div>

          {/* Section: Admin Reply */}
          <div>
            <AdminReplyPanel review={review} />
          </div>
        </div>

        {/* Right Column (Sidebar AI Analysis) */}
        <div className="xl:col-span-1 space-y-6 flex flex-col">
          {/* Section: AI Analysis */}
          <div className="flex-1">
            <AIReviewAnalysis review={review} />
          </div>
        </div>
      </div>
    </div>
  );
}
