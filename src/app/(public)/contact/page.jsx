'use client';

import React, { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'support', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // এপিআই কল সিমুলেশন
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setSuccess(true);
    setFormData({ name: '', email: '', subject: 'support', message: '' });

    // ৪ সেকেন্ড পর সাকসেস মেসেজ হাইড হবে
    setTimeout(() => setSuccess(false), 4000);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-amber-500/30 selection:text-amber-400">

      {/* Header Container */}
      <section className="max-w-7xl mx-auto px-4 pt-16 md:pt-24 text-center space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-amber-500 bg-amber-500/10 px-3 py-1 rounded-full">
          Support & Inquiries
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-100">
          Let’s Start a Conversation.
        </h1>
        <p className="text-zinc-500 text-xs md:text-sm max-w-xl mx-auto">
          Whether you need enterprise integration help, custom features, or general guidance—our core tech team is here to assist.
        </p>
      </section>

      {/* Main Structural Grid */}
      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-3 gap-12">

        {/* Left Side: Contact Cards */}
        <div className="lg:col-span-1 space-y-6">
          <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-2xl space-y-3">
            <span className="text-xl">🛠️</span>
            <h3 className="text-sm font-bold text-zinc-200">Technical Ops</h3>
            <p className="text-zinc-500 text-xs">Facing server deployment lag or DB indexing issues?</p>
            <p className="text-xs font-mono text-amber-400">devops@restomind-system.com</p>
          </div>

          <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-2xl space-y-3">
            <span className="text-xl">💼</span>
            <h3 className="text-sm font-bold text-zinc-200">Enterprise Licensing</h3>
            <p className="text-zinc-500 text-xs">For multi-location corporate structures and custom dynamic rates.</p>
            <p className="text-xs font-mono text-zinc-300">sales@restomind-system.com</p>
          </div>

          <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-2xl space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">Global Offices</h4>
            <div className="space-y-2 text-xs text-zinc-500">
              <p>
                <strong className="text-zinc-300 block">Silicon Valley Base:</strong>
                88 Tech Park Drive, Suite 404, CA
              </p>
              <p>
                <strong className="text-zinc-300 block">Euro Fulfillment Node:</strong>
                Terminal 3 Building, Amsterdam Port, NL
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Advanced Interactive Form */}
        <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-3xl p-6 md:p-10 shadow-2xl relative">

          <form onSubmit={handleFormSubmit} className="space-y-6">

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. David Chen"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-amber-500 text-zinc-200 transition"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="d.chen@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-amber-500 text-zinc-200 transition"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Inquiry Category</label>
              <select
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-xs focus:outline-none focus:border-amber-500 text-zinc-300"
              >
                <option value="support">Report a Bug / Technical Malfunction</option>
                <option value="sales">Request Custom Enterprise Demo</option>
                <option value="billing">Billing & Token Disputes</option>
                <option value="other">General Partnership Ideas</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Message Breakdown</label>
              <textarea
                rows={5}
                required
                placeholder="State your operational problem or custom module request in detail..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-amber-500 text-zinc-200 transition resize-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-zinc-800/60">

              <div className="min-h-[20px]">
                {success && (
                  <p className="text-xs text-green-400 font-bold flex items-center gap-1.5 animate-pulse">
                    <span>✓</span> Transmission routed successfully. Response window: 12 Hours.
                  </p>
                )}
                {!success && (
                  <p className="text-[11px] text-zinc-500">
                    All logs are secure and compliant under enterprise privacy rules.
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-zinc-950 px-8 py-3 rounded-xl text-xs font-black tracking-wider transition whitespace-nowrap"
              >
                {isSubmitting ? 'Routing Data...' : 'Dispatch Message'}
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}