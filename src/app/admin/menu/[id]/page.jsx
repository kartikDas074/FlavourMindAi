'use client';

import React, { use, useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getSingleFood } from '@/lib/food';



export default function AdminFoodDetailsPage({ params }) {
  const { id } = use(params);
  const router = useRouter();
  const [food, setFood] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFoodData() {
      try {
        setLoading(true);
        const result = await getSingleFood(id);

        // ব্যাকএন্ড ফরম্যাট (result.success এবং result.data) চেক করা হচ্ছে
        if (result && result.success && result.data) {
          setFood(result.data);
        } else {
          setErrorMsg(result?.message || 'Food item not found.');
        }
      } catch (err) {
        setErrorMsg(err.message || 'Something went wrong while fetching data.');
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      fetchFoodData();
    }
  }, [id]);

  if (errorMsg) {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-100 p-8 flex flex-col items-center justify-center space-y-4">
        <h1 className="text-2xl font-bold text-red-400">Error</h1>
        <p className="text-zinc-400 text-sm">{errorMsg}</p>
        <Link
          href="/admin/menu"
          className="px-5 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-semibold rounded-lg text-xs"
        >
          Back to Menu
        </Link>
      </div>
    );
  }

  if (loading || !food) {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-100 p-8 flex flex-col items-center justify-center space-y-4">
        <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-zinc-400 text-xs">Loading details...</p>
      </div>
    );
  }

  // Calculate average rating from review items safely
  const reviews = food.reviews || [];
  const initialRating = typeof food.rating === 'number' ? food.rating : 0;
  const averageRating = reviews.length > 0
    ? (reviews.reduce((sum, rev) => sum + (rev.rating || 0), 0) / reviews.length).toFixed(1)
    : initialRating.toFixed(1);

  // Fallback for numbers to prevent template string crash if values are missing
  const price = typeof food.price === 'number' ? food.price : 0;
  const discountPrice = typeof food.discountPrice === 'number' ? food.discountPrice : null;

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-4 md:p-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">

        {/* HEADER BAR */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-5">
          <div className="space-y-2">
            <div className="flex items-center space-x-3">
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-zinc-50 to-zinc-400 bg-clip-text text-transparent">
                {food.name}
              </h1>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${food.status === 'available'
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                }`}>
                {food.status === 'available' ? 'Available' : 'Unavailable'}
              </span>
            </div>
            <p className="text-zinc-500 text-sm font-medium">
              Category: <span className="text-amber-400 font-semibold">{food.category}</span>
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <Link
              href="/admin/menu"
              className="px-4 py-2 border border-zinc-800 hover:border-zinc-700 bg-zinc-950/40 text-zinc-400 hover:text-zinc-200 text-xs font-semibold rounded-lg transition-colors"
            >
              Back to Menu
            </Link>
            <Link
              href={`/admin/menu/edit/${food.id || food._id}`}
              className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-zinc-950 text-xs font-bold rounded-lg transition-colors"
            >
              Edit Food
            </Link>
          </div>
        </div>

        {/* TOP SECTION (Image & Key Stats) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-6 relative h-64 md:h-80 w-full bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={food.image}
              alt={food.name}
              className="h-full w-full object-cover"
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80';
              }}
            />
            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {food.todaySpecial && (
                <span className="bg-amber-500 text-zinc-950 font-bold px-2.5 py-0.5 rounded text-[10px] shadow-lg">
                  TOD'S SPECIAL
                </span>
              )}
              {food.featured && (
                <span className="bg-zinc-950/80 backdrop-blur border border-zinc-800 text-amber-400 font-bold px-2.5 py-0.5 rounded text-[10px] shadow-lg">
                  FEATURED FOOD
                </span>
              )}
            </div>
          </div>

          <div className="md:col-span-6 space-y-6">
            <div className="bg-zinc-900/60 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-6">
              <h2 className="text-zinc-400 text-xs font-bold uppercase tracking-wider border-b border-zinc-800 pb-2">Menu Highlights</h2>

              <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                <div className="space-y-1">
                  <div className="text-xs text-zinc-500 uppercase font-semibold">Pricing</div>
                  <div className="text-2xl font-bold text-amber-500">
                    {discountPrice ? (
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-zinc-500 line-through">${price.toFixed(2)}</span>
                        <span>${discountPrice.toFixed(2)}</span>
                      </div>
                    ) : (
                      <span>${price.toFixed(2)}</span>
                    )}
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-xs text-zinc-500 uppercase font-semibold">Rating</div>
                  <div className="text-lg font-bold text-zinc-200 flex items-center space-x-1.5">
                    <span className="text-amber-500">★</span>
                    <span>{averageRating}</span>
                    <span className="text-zinc-500 text-xs font-normal">({reviews.length} reviews)</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-xs text-zinc-500 uppercase font-semibold">Cooking Time</div>
                  <div className="text-lg font-bold text-zinc-200">
                    ⏱️ {food.cookingTime || '--'} minutes
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-xs text-zinc-500 uppercase font-semibold">Calories</div>
                  <div className="text-lg font-bold text-zinc-200">
                    🔥 {food.calories || '--'} kcal
                  </div>
                </div>

                <div className="space-y-1 col-span-2">
                  <div className="text-xs text-zinc-500 uppercase font-semibold">Serving Size</div>
                  <div className="text-sm font-semibold text-zinc-300">
                    📦 {food.servingSize || 'Not specified'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* DESCRIPTION & INGREDIENTS */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">

          {/* Description Section */}
          <div className="md:col-span-7 bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-4">
            <h2 className="text-sm font-bold uppercase text-zinc-400 tracking-wider border-b border-zinc-800 pb-2">Description</h2>
            <p className="text-sm text-zinc-300 leading-relaxed">
              {food.description}
            </p>
            {food.fullDescription && (
              <p className="text-sm text-zinc-400 leading-relaxed pt-2">
                {food.fullDescription}
              </p>
            )}
          </div>

          {/* Ingredients Section */}
          <div className="md:col-span-5 bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-4">
            <h2 className="text-sm font-bold uppercase text-zinc-400 tracking-wider border-b border-zinc-800 pb-2">Ingredients</h2>
            <div className="flex flex-wrap gap-2 pt-2">
              {food.ingredients && food.ingredients.length > 0 ? (
                food.ingredients.map((ing, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-zinc-950 text-zinc-300 border border-zinc-800 rounded-full text-xs font-medium"
                  >
                    {ing}
                  </span>
                ))
              ) : (
                <p className="text-xs text-zinc-500 italic">No ingredients specified.</p>
              )}
            </div>
          </div>

        </div>

        {/* NUTRITION & INFO LAYOUT */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">

          {/* Nutrition Facts */}
          <div className="md:col-span-7 bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-4">
            <h2 className="text-sm font-bold uppercase text-zinc-400 tracking-wider border-b border-zinc-800 pb-2">Nutrition Facts</h2>

            <div className="grid grid-cols-4 gap-4 pt-2">
              <div className="bg-zinc-950/80 border border-zinc-850 rounded-xl p-3 text-center">
                <div className="text-[10px] text-zinc-500 uppercase font-semibold">Protein</div>
                <div className="text-base font-bold text-amber-500 mt-1">{food.nutrition?.protein || '--'}</div>
              </div>
              <div className="bg-zinc-950/80 border border-zinc-850 rounded-xl p-3 text-center">
                <div className="text-[10px] text-zinc-500 uppercase font-semibold">Carbs</div>
                <div className="text-base font-bold text-amber-500 mt-1">{food.nutrition?.carbs || '--'}</div>
              </div>
              <div className="bg-zinc-950/80 border border-zinc-850 rounded-xl p-3 text-center">
                <div className="text-[10px] text-zinc-500 uppercase font-semibold">Fat</div>
                <div className="text-base font-bold text-amber-500 mt-1">{food.nutrition?.fat || '--'}</div>
              </div>
              <div className="bg-zinc-950/80 border border-zinc-850 rounded-xl p-3 text-center">
                <div className="text-[10px] text-zinc-500 uppercase font-semibold">Calories</div>
                <div className="text-base font-bold text-amber-500 mt-1">{food.nutrition?.calories || food.calories || '--'}</div>
              </div>
            </div>
          </div>

          {/* Restaurant Information */}
          <div className="md:col-span-5 bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-4">
            <h2 className="text-sm font-bold uppercase text-zinc-400 tracking-wider border-b border-zinc-800 pb-2">System Audit</h2>

            <div className="text-xs text-zinc-400 space-y-3 pt-1">
              {food.createdAt && (
                <div className="flex justify-between">
                  <span className="text-zinc-500">Created Date:</span>
                  <span>{new Date(food.createdAt).toLocaleDateString()}</span>
                </div>
              )}
              {food.updatedAt && (
                <div className="flex justify-between">
                  <span className="text-zinc-500">Last Updated:</span>
                  <span>{new Date(food.updatedAt).toLocaleDateString()}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-zinc-500">Menu ID:</span>
                <span className="font-mono text-zinc-300">{food.id || food._id}</span>
              </div>
            </div>
          </div>

        </div>

        {/* CUSTOMER REVIEWS PREVIEW */}
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
            <h2 className="text-sm font-bold uppercase text-zinc-400 tracking-wider">Customer Reviews Preview</h2>
            <button
              onClick={() => alert("All reviews preview loaded successfully.")}
              className="text-xs text-amber-500 hover:text-amber-400 font-semibold"
            >
              View All Reviews Button
            </button>
          </div>

          <div className="space-y-4 pt-2">
            {reviews.length > 0 ? (
              reviews.map((rev) => (
                <div key={rev.id || rev._id} className="bg-zinc-950/60 border border-zinc-850 p-4 rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-xs text-zinc-200">{rev.author}</span>
                    <span className="text-xs text-zinc-500">{rev.date}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-amber-500 text-xs">
                    <span>★</span>
                    <span className="font-bold">{(rev.rating || 0).toFixed(1)}</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed italic">
                    "{rev.comment}"
                  </p>
                </div>
              ))
            ) : (
              <p className="text-xs text-zinc-500 italic">No reviews recorded yet for this menu item.</p>
            )}
          </div>
        </div>

        {/* AI INSIGHTS */}
        {/* <div className="bg-gradient-to-br from-zinc-900 to-amber-950/20 backdrop-blur-xl border border-zinc-800/80 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <div className="flex items-center space-x-2">
              <span className="text-lg">✨</span>
              <h2 className="text-lg font-semibold tracking-wide uppercase text-amber-200">AI Insights</h2>
            </div>
            <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2.5 py-0.5 rounded text-[10px] uppercase font-bold tracking-widest">
              Coming Soon
            </span>
          </div>

          <p className="text-xs text-zinc-400 leading-relaxed">
            FlavorMind AI extracts customer feedback sentiments, calculates demand elasticities, and helps refine catalog wording automatically.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              disabled
              className="flex items-center justify-center space-x-2 px-4 py-2.5 bg-zinc-850 hover:bg-zinc-800 text-zinc-400 font-medium rounded-lg text-xs border border-zinc-800 cursor-not-allowed transition-colors"
            >
              <span>✨ Generate Better Description</span>
            </button>
            <button
              type="button"
              disabled
              className="flex items-center justify-center space-x-2 px-4 py-2.5 bg-zinc-850 hover:bg-zinc-800 text-zinc-400 font-medium rounded-lg text-xs border border-zinc-800 cursor-not-allowed transition-colors"
            >
              <span>✨ Summarize Customer Reviews</span>
            </button>
            <button
              type="button"
              disabled
              className="flex items-center justify-center space-x-2 px-4 py-2.5 bg-zinc-850 hover:bg-zinc-800 text-zinc-400 font-medium rounded-lg text-xs border border-zinc-800 cursor-not-allowed transition-colors"
            >
              <span>✨ Recommend Similar Foods</span>
            </button>
            <button
              type="button"
              disabled
              className="flex items-center justify-center space-x-2 px-4 py-2.5 bg-zinc-850 hover:bg-zinc-800 text-zinc-400 font-medium rounded-lg text-xs border border-zinc-800 cursor-not-allowed transition-colors"
            >
              <span>✨ Improve Menu Content</span>
            </button>
          </div>
        </div> */}

      </div>
    </div>
  );
}