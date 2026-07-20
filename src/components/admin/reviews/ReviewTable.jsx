"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Eye, 
  CheckCircle, 
  XCircle, 
  Trash2, 
  Star,
  MoreVertical,
  Clock,
  ThumbsUp,
  ThumbsDown,
  Minus
} from "lucide-react";
import Image from "next/image";

const statusStyles = {
  approved: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  pending: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  rejected: "bg-rose-500/10 text-rose-400 border-rose-500/20",
};

const sentimentStyles = {
  positive: { icon: ThumbsUp, color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20" },
  neutral: { icon: Minus, color: "text-slate-400", bg: "bg-slate-500/10 border-slate-500/20" },
  negative: { icon: ThumbsDown, color: "text-rose-400", bg: "bg-rose-500/10 border-rose-500/20" }
};

export default function ReviewTable({ reviews }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [openMenuId, setOpenMenuId] = useState(null);
  const itemsPerPage = 5;

  const totalPages = Math.ceil(reviews.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedReviews = reviews.slice(startIndex, startIndex + itemsPerPage);

  const toggleMenu = (id) => {
    if (openMenuId === id) setOpenMenuId(null);
    else setOpenMenuId(id);
  };

  const renderStars = (rating) => {
    return (
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star 
            key={star} 
            size={14} 
            className={star <= rating ? "fill-amber-400 text-amber-400" : "fill-slate-700 text-slate-700"} 
          />
        ))}
      </div>
    );
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-700/50 bg-slate-900/20 text-slate-400 text-xs uppercase tracking-wider">
              <th className="py-4 px-6 font-semibold">Customer</th>
              <th className="py-4 px-6 font-semibold">Food & Rating</th>
              <th className="py-4 px-6 font-semibold min-w-[250px]">Review</th>
              <th className="py-4 px-6 font-semibold">Sentiment & Status</th>
              <th className="py-4 px-6 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700/50">
            {paginatedReviews.map((review) => {
              const SentimentIcon = sentimentStyles[review.sentiment].icon;

              return (
                <tr 
                  key={review.id} 
                  className="hover:bg-slate-700/20 transition-colors duration-200 group"
                >
                  {/* Customer */}
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="relative w-9 h-9 rounded-full overflow-hidden border border-slate-600">
                        <Image src={review.customer.avatar} alt={review.customer.name} fill className="object-cover" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-slate-200">{review.customer.name}</span>
                        <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-0.5">
                          <Clock size={10} />
                          {new Date(review.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Food & Rating */}
                  <td className="py-4 px-6">
                    <div className="flex flex-col gap-1.5">
                      <span className="text-sm font-semibold text-white group-hover:text-orange-400 transition-colors line-clamp-1">
                        {review.food.name}
                      </span>
                      {renderStars(review.rating)}
                    </div>
                  </td>

                  {/* Review Text */}
                  <td className="py-4 px-6">
                    <p className="text-sm text-slate-300 line-clamp-2 pr-4">
                      "{review.review}"
                    </p>
                  </td>

                  {/* Sentiment & Status */}
                  <td className="py-4 px-6">
                    <div className="flex flex-col gap-2">
                      <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold border w-fit ${sentimentStyles[review.sentiment].bg} ${sentimentStyles[review.sentiment].color}`}>
                        <SentimentIcon size={12} />
                        {review.sentiment.toUpperCase()}
                      </div>
                      <span className={`inline-block px-3 py-1 rounded-full text-[11px] font-bold border text-center w-fit ${statusStyles[review.status]}`}>
                        {review.status.toUpperCase()}
                      </span>
                    </div>
                  </td>

                  {/* Actions */}
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link 
                        href={`/admin/reviews/${review.id.replace('REV-', '')}`}
                        className="p-2 bg-slate-700/50 hover:bg-orange-500 hover:text-white rounded-lg text-slate-300 transition-all"
                        title="View Details"
                      >
                        <Eye size={16} />
                      </Link>
                      <div className="relative">
                        <button 
                          onClick={() => toggleMenu(review.id)}
                          className="p-2 bg-slate-700/50 hover:bg-slate-600 rounded-lg text-slate-300 transition-all"
                          title="More Actions"
                        >
                          <MoreVertical size={16} />
                        </button>
                        
                        {openMenuId === review.id && (
                          <div className="absolute right-0 top-full mt-2 w-40 bg-slate-800 border border-slate-700 rounded-xl shadow-xl z-50 overflow-hidden text-left animate-in fade-in zoom-in duration-200">
                            <button 
                              onClick={() => setOpenMenuId(null)}
                              className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-emerald-400 hover:bg-slate-700/50 transition-colors"
                            >
                              <CheckCircle size={14} /> Approve
                            </button>
                            <button 
                              onClick={() => setOpenMenuId(null)}
                              className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-amber-400 hover:bg-slate-700/50 transition-colors"
                            >
                              <XCircle size={14} /> Reject
                            </button>
                            <div className="h-px bg-slate-700/50 w-full my-1"></div>
                            <button 
                              onClick={() => setOpenMenuId(null)}
                              className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-rose-400 hover:bg-rose-500/10 transition-colors"
                            >
                              <Trash2 size={14} /> Delete
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      
      {/* Pagination Footer */}
      <div className="border-t border-slate-700/50 p-4 flex items-center justify-between text-sm text-slate-400 bg-slate-900/30">
        <div>Showing {reviews.length === 0 ? 0 : startIndex + 1} to {Math.min(startIndex + itemsPerPage, reviews.length)} of {reviews.length} reviews</div>
        <div className="flex items-center gap-1">
          <button 
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Prev
          </button>
          
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <button 
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`px-3 py-1 rounded-md transition-colors ${
                currentPage === page 
                  ? 'bg-orange-500 text-white shadow-[0_0_10px_rgba(249,115,22,0.3)]' 
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
              }`}
            >
              {page}
            </button>
          ))}

          <button 
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages || totalPages === 0}
            className="px-3 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
