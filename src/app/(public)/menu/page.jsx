"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, Clock, Flame, ChevronLeft, ChevronRight, Eye, Sparkles, Zap, Heart, Shield } from "lucide-react";
import MenuSidebar from "@/components/public/menu/MenuSidebar";
import MenuFilterBar from "@/components/public/menu/MenuFilterBar";
import { getFoods } from "@/lib/food"; // তোমার প্রোজেক্টের সঠিক পাথ অনুযায়ী রেখো

export default function ExploreMenuPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const [foods, setFoods] = useState([]);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 8,
    totalPages: 1
  });
  const [loading, setLoading] = useState(true);

  // ব্যাকএন্ড থেকে ডেটা আনার মেইন ফাংশন
  const fetchDynamicFoods = async () => {
    try {
      setLoading(true);

      // ক্যাটাগরি "All" হলে ব্যাকএন্ডে খালি স্ট্রিং যাবে যাতে সব ক্যাটাগরি আসে
      const selectedCategory = category === "All" ? "" : category;

      const res = await getFoods({
        page: currentPage,
        limit: itemsPerPage,
        search: search,
        category: selectedCategory,
        status: "available", // তোমার ডাটাবেজের স্ট্যাটাস 'available', তাই এটা ফিক্সড করা হলো
        sortBy: "createdAt",
        order: "desc"
      });

      if (res && res.success) {
        setFoods(res.data || []);
        setPagination(res.pagination || { total: 0, page: 1, limit: 8, totalPages: 1 });
      }
    } catch (error) {
      console.error("Error fetching foods from server:", error);
    } finally {
      setLoading(false);
    }
  };

  // সার্চ বা ক্যাটাগরি ফিল্টার চেঞ্জ হলে পেজ ১ এ রিসেট হবে এবং নতুন ডেটা আসবে
  useEffect(() => {
    if (currentPage === 1) {
      fetchDynamicFoods();
    } else {
      setCurrentPage(1);
    }
  }, [search, category]);

  // পেজ নম্বর চেঞ্জ হলে এই ইফেক্ট কাজ করবে
  useEffect(() => {
    fetchDynamicFoods();
  }, [currentPage]);

  // MongoDB Object _id হ্যান্ডেল করার জন্য সেফ আইডি ফাংশন
  const getFoodId = (food) => {
    if (!food?._id) return "";
    if (typeof food._id === "object" && food._id.$oid) {
      return food._id.$oid;
    }
    return food._id;
  };

  return (
    <div className="bg-slate-950 min-h-screen text-slate-100 font-sans">
      <main className="p-6 max-w-7xl mx-auto space-y-8">

        {/* Header */}
        <div className="text-center space-y-2 py-6">
          <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">Explore Our Menu</h1>
          <p className="text-slate-400 text-sm md:text-base max-w-lg mx-auto">
            Discover delicious, chef-crafted dishes optimized for your diet and health metrics.
          </p>
        </div>

        {/* Filters */}
        <MenuFilterBar
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
        />

        {/* Content layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

          {/* Main menu grid (col-span-3) */}
          <div className="lg:col-span-3 space-y-6 flex flex-col justify-between">
            {loading ? (
              <div className="p-12 flex flex-col items-center justify-center space-y-3 min-h-[350px]">
                <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-slate-500 text-xs">Fetching items from kitchen database...</p>
              </div>
            ) : foods.length === 0 ? (
              <div className="bg-slate-800/30 border border-slate-700/50 rounded-2xl p-12 text-center text-slate-500 min-h-[350px] flex items-center justify-center">
                No dishes match your search criteria.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {foods.map((food) => {
                  const foodId = getFoodId(food);
                  return (
                    <div key={foodId || food.name} className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl overflow-hidden hover:border-orange-500/30 transition-all flex flex-col justify-between group">
                      <div className="relative w-full aspect-video">
                        <Image
                          src={food.image || "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=400"}
                          alt={food.name}
                          fill
                          sizes="(max-w-768px) 100vw, 33vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />

                        {food.todaySpecial && (
                          <span className="absolute top-3 left-3 text-[10px] font-bold text-orange-400 bg-orange-500/10 px-2 py-0.5 border border-orange-500/20 rounded uppercase tracking-wider backdrop-blur-sm flex items-center gap-1">
                            <Flame size={10} className="fill-orange-400" /> Special Offer
                          </span>
                        )}
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="text-base font-bold text-white group-hover:text-orange-400 transition-colors line-clamp-1">{food.name}</h3>
                          </div>

                          <div className="flex items-center gap-2 text-xs text-slate-400 mt-1.5 font-medium">
                            <span>{food.category}</span>
                            <span>•</span>
                            <span>{food.calories} kcal</span>
                            <span>•</span>
                            <span className="flex items-center gap-0.5"><Clock size={10} /> {food.cookingTime}m</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between border-t border-slate-700/30 pt-3">
                          <span className="text-base font-extrabold text-emerald-400">${food.price}</span>
                          <span className="flex items-center gap-1 text-xs text-amber-400 font-bold"><Star size={12} className="fill-current" /> {food.rating || 0}</span>
                        </div>

                        {/* ডাইনামিক MongoDB _id দিয়ে ডিটেইলস লিংক */}
                        <Link
                          href={`/menu/${foodId}`}
                          className="w-full flex items-center justify-center gap-1.5 py-2.5 bg-slate-900 border border-slate-700 hover:bg-slate-800 hover:border-slate-600 text-slate-200 rounded-xl text-xs font-bold transition-all"
                        >
                          <Eye size={12} /> View Details
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Pagination UI */}
            {!loading && pagination.totalPages > 1 && (
              <div className="border-t border-slate-700/50 pt-6 flex items-center justify-between text-sm text-slate-400 mt-auto">
                <div>
                  Showing {((pagination.page - 1) * pagination.limit) + 1} to {Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total} dishes
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={pagination.page === 1}
                    className="p-2 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft size={16} />
                  </button>

                  {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors ${pagination.page === page
                        ? "bg-orange-500 text-white shadow-[0_0_10px_rgba(249,115,22,0.3)]"
                        : "bg-slate-800 hover:bg-slate-700 text-slate-300"
                        }`}
                    >
                      {page}
                    </button>
                  ))}

                  <button
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, pagination.totalPages))}
                    disabled={pagination.page === pagination.totalPages}
                    className="p-2 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right sidebar & AI widget (col-span-1) */}
          <div className="lg:col-span-1 space-y-6 flex flex-col">
            <MenuSidebar />

            {/* AI Recommendation Card */}
            <div className="bg-slate-800/50 backdrop-blur-md border border-orange-500/25 rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between shadow-[0_0_30px_rgba(249,115,22,0.15)] flex-1 min-h-[350px]">
              <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full blur-[80px] pointer-events-none" />

              <div className="relative z-10 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-orange-500/20 text-orange-400 rounded-xl">
                        <Sparkles size={20} />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white leading-tight">AI Dining Advisor</h4>
                        <p className="text-[10px] text-slate-400">Personalized menus based on food habits.</p>
                      </div>
                    </div>
                    <span className="shrink-0 bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider flex items-center gap-1">
                      <Zap size={8} className="fill-amber-400" /> Coming Soon
                    </span>
                  </div>

                  <div className="space-y-3.5 mt-4">
                    <div className="bg-slate-900/40 p-3.5 rounded-xl border border-slate-700/50">
                      <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Recommended Foods</span>
                      <p className="text-xs text-slate-200">Lobster Bisque, Truffle Glazed Steak</p>
                    </div>
                    <div className="bg-slate-900/40 p-3.5 rounded-xl border border-slate-700/50">
                      <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Healthy Alternatives</span>
                      <p className="text-xs text-slate-200">Avocado Quinoa Salad (Rich in protein, low carbs)</p>
                    </div>
                    <div className="bg-slate-900/40 p-3.5 rounded-xl border border-slate-700/50">
                      <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Popular Combos</span>
                      <p className="text-xs text-slate-200">Spicy Tuna Crispy Rice + Hibiscus Lychee Mocktail</p>
                    </div>
                  </div>
                </div>

                <button disabled className="w-full py-2.5 bg-slate-900/60 border border-slate-700/50 text-slate-500 rounded-xl text-xs font-bold cursor-not-allowed hover:bg-slate-800 transition-colors mt-6">
                  Personalize My Menu
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Feature Highlights */}
        <section className="bg-slate-800/40 border border-slate-700/50 rounded-3xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {[
            { title: "Sourced Locally", desc: "We source our vegetables and premium cuts from certified local organic farms daily.", icon: Heart },
            { title: "Chefs Mastery", desc: "Every plate is calibrated, cooked, and plated to maintain strict culinary consistency.", icon: Sparkles },
            { title: "Diet Transparency", desc: "No hidden ingredients. Get complete calorie and macro transparency on all foods.", icon: Shield },
          ].map((feat, idx) => (
            <div key={idx} className="flex gap-4">
              <div className="p-3 bg-slate-900/60 border border-slate-700 text-orange-400 rounded-2xl h-fit shrink-0"><feat.icon size={18} /></div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-white">{feat.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{feat.desc}</p>
              </div>
            </div>
          ))}
        </section>

      </main>
    </div>
  );
}