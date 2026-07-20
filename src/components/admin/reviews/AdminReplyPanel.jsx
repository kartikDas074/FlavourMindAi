"use client";

import { MessageSquareReply, Send } from "lucide-react";
import Image from "next/image";

export default function AdminReplyPanel({ review }) {
  const hasReply = !!review.adminReply;

  return (
    <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6">
      <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
        <MessageSquareReply className="text-blue-400" size={20} />
        Admin Reply
      </h3>

      {hasReply ? (
        <div className="flex gap-4 p-5 bg-slate-900/40 rounded-xl border border-slate-700/50">
          <div className="relative w-10 h-10 rounded-full overflow-hidden border border-slate-600 shrink-0">
            <Image src="https://i.pravatar.cc/150?u=admin" alt="Admin" fill className="object-cover" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1">
              <h4 className="text-sm font-bold text-slate-200">Store Manager</h4>
              <span className="text-xs text-emerald-400 font-medium bg-emerald-500/10 px-2 py-0.5 rounded-md">Published</span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              {review.adminReply}
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="bg-slate-900/30 border border-slate-700/50 rounded-xl p-1 focus-within:border-orange-500/50 focus-within:ring-1 focus-within:ring-orange-500/50 transition-all overflow-hidden flex flex-col">
            <textarea
              className="w-full h-32 bg-transparent p-3 text-sm text-white placeholder-slate-500 focus:outline-none resize-none"
              placeholder="Draft a public response to the customer..."
            />
            <div className="bg-slate-800 p-2 flex justify-end rounded-b-lg border-t border-slate-700/50">
              <button className="flex items-center gap-2 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg text-sm font-medium transition-all shadow-lg shadow-orange-500/20">
                <Send size={14} /> Submit Reply
              </button>
            </div>
          </div>
          <p className="text-xs text-slate-500 flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 bg-slate-500 rounded-full" />
            Your reply will be visible to the public.
          </p>
        </div>
      )}
    </div>
  );
}
