"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, Sparkles, Star, Heart, ArrowRight, ShieldCheck, Truck, Users, Award, Clock, Flame, Zap, Brain } from "lucide-react";
import PublicNewsletter from "@/components/public/Newsletter";
import { mockFoods } from "@/data/foods";
import { blogs } from "@/data/blogs";
import ChatAssistant from "@/components/public/menu/ChatAssist";

export default function LandingPage() {
  const [searchQuery, setSearchQuery] = useState("");

  // Categorize mock data
  const featuredFoods = mockFoods.slice(0, 8);
  const bestSellers = mockFoods.filter(f => f.featured).slice(0, 4);
  const todaysSpecials = mockFoods.filter(f => f.todaySpecial).slice(0, 2);
  const latestBlogs = blogs.slice(0, 3);

  const categories = [
    { name: "Pizza", icon: "🍕", count: 12 },
    { name: "Burger", icon: "🍔", count: 8 },
    { name: "Pasta", icon: "🍝", count: 14 },
    { name: "BBQ", icon: "🍖", count: 6 },
    { name: "Seafood", icon: "🐟", count: 10 },
    { name: "Desserts", icon: "🍰", count: 9 },
    { name: "Drinks", icon: "🍹", count: 15 },
  ];

  const testimonials = [
    {
      name: "Marcus Brodie",
      avatar: "https://i.pravatar.cc/150?u=marcus",
      comment: "FlavorMind AI correctly recommended the Truffle Ribeye based on my previous dinner habits. Simply incredible!",
      rating: 5
    },
    {
      name: "Eleanor Vance",
      avatar: "https://i.pravatar.cc/150?u=eleanor",
      comment: "Fastest delivery in town, and the food arrived piping hot. The Saffron Paella is a masterclass in flavor.",
      rating: 5
    },
    {
      name: "Sophia Martinez",
      avatar: "https://i.pravatar.cc/150?u=sophia",
      comment: "The nutritional breakdowns help me track my calories accurately. Healthy dining done right.",
      rating: 4.8
    }
  ];

  return (
    <div className="bg-slate-950 min-h-screen text-slate-100 font-sans">


      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center py-20 px-4 overflow-hidden border-b border-slate-900">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1544025162-d76694265947?w=1600&auto=format&fit=crop&q=80"
            alt="Restaurant banner"
            fill
            className="object-cover opacity-20 filter brightness-50"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-orange-500/10 text-orange-400 border border-orange-500/20 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">
            <Sparkles size={12} className="fill-orange-400" /> Gastronomy Powered by Artificial Intelligence
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Elevating Flavors Through <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">
              Intelligent Culinary Design
            </span>
          </h1>

          <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto font-medium">
            Explore chef-curated menus, customize your dishes with dietary constraints, and enjoy AI-guided dining tailored to your palate.
          </p>

          {/* Search bar */}
          <div className="max-w-md mx-auto flex items-center bg-slate-900/80 border border-slate-800 rounded-2xl p-2 focus-within:border-orange-500/50 focus-within:ring-1 focus-within:ring-orange-500/50 transition-all backdrop-blur-sm">
            <Search className="text-slate-500 ml-3" size={18} />
            <input
              type="text"
              placeholder="Search for Truffle Steak, Saffron Paella..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent border-0 focus:ring-0 text-white placeholder-slate-500 text-sm py-2 px-3 focus:outline-none"
            />
            <button className="px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-xs font-bold transition-all shrink-0">
              Find Food
            </button>
          </div>

          <div className="flex items-center justify-center gap-4">
            <Link href="/menu" className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-sm font-semibold transition-all shadow-[0_0_20px_rgba(249,115,22,0.3)]">
              Browse Menu
            </Link>
            <button className="px-6 py-3 bg-slate-900 border border-slate-700/50 hover:bg-slate-800 text-slate-300 hover:text-white rounded-xl text-sm font-semibold transition-colors">
              Reserve Table
            </button>
          </div>

          {/* Slogan stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-10 border-t border-slate-900/60 max-w-4xl mx-auto">
            {[
              { label: "Happy Customers", val: "15k+" },
              { label: "Orders Served", val: "120k+" },
              { label: "Premium Dishes", val: "80+" },
              { label: "Years Experience", val: "12+" }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <span className="block text-2xl md:text-3xl font-extrabold text-white">{stat.val}</span>
                <span className="text-xs text-slate-500 font-semibold mt-1 block uppercase tracking-wider">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-bold text-orange-400 bg-orange-500/10 px-3 py-1 rounded-full border border-orange-500/20 uppercase tracking-wider">
            Explore
          </span>
          <h2 className="text-3xl font-bold text-white tracking-tight">Popular Categories</h2>
          <p className="text-slate-400 text-sm">Discover local flavors and custom dishes.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
          {categories.map((cat, i) => (
            <div key={i} className="bg-slate-800/40 border border-slate-700/40 rounded-2xl p-5 text-center hover:border-orange-500/40 hover:bg-slate-800 transition-all cursor-pointer group">
              <span className="text-3xl group-hover:scale-110 transition-transform block mb-3">{cat.icon}</span>
              <h3 className="text-sm font-bold text-white mb-0.5">{cat.name}</h3>
              <span className="text-[11px] text-slate-500">{cat.count} items</span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Foods */}
      <section className="py-20 bg-slate-900/40 border-y border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-bold text-orange-400 bg-orange-500/10 px-3 py-1 rounded-full border border-orange-500/20 uppercase tracking-wider">
                Gourmet Selection
              </span>
              <h2 className="text-3xl font-bold text-white mt-3 tracking-tight">Featured Foods</h2>
              <p className="text-slate-400 text-sm mt-1">Our finest dishes cooked to culinary perfection.</p>
            </div>
            <Link href="/menu" className="flex items-center gap-1.5 text-sm font-bold text-orange-400 hover:text-orange-300 group">
              View Full Menu <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredFoods.map((food) => (
              <div key={food.id} className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl overflow-hidden hover:border-orange-500/30 transition-all flex flex-col justify-between group">
                <div className="relative w-full aspect-video">
                  <Image src={food.image} alt={food.name} fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="text-base font-bold text-white group-hover:text-orange-400 transition-colors line-clamp-1">{food.name}</h3>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">{food.description}</p>
                  </div>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-base font-extrabold text-emerald-400">${food.price}</span>
                    <span className="flex items-center gap-1 text-xs text-amber-400 font-bold"><Star size={12} className="fill-current" /> {food.rating}</span>
                  </div>
                  <Link
                    href={`/menu/${food.id}`}
                    className="w-full flex items-center justify-center py-2 bg-slate-900 border border-slate-700 hover:bg-slate-800 hover:border-slate-600 text-slate-200 rounded-xl text-xs font-bold transition-all"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose FlavorMind AI */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs font-bold text-orange-400 bg-orange-500/10 px-3 py-1 rounded-full border border-orange-500/20 uppercase tracking-wider">
            Our Strengths
          </span>
          <h2 className="text-3xl font-bold text-white tracking-tight">Why Choose FlavorMind AI</h2>
          <p className="text-slate-400 text-sm">We combine classic culinary craftsmanship with state-of-the-art AI personalization.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-6">
          {[
            { title: "Fresh Ingredients", desc: "Sourced daily from organic local farms.", icon: ShieldCheck, color: "text-emerald-400", bg: "bg-emerald-500/10" },
            { title: "Professional Chefs", desc: "Expert chefs crafting gourmet experiences.", icon: Award, color: "text-blue-400", bg: "bg-blue-500/10" },
            { title: "Fast Delivery", desc: "Delivered fresh to your doorstep within 30 mins.", icon: Truck, color: "text-cyan-400", bg: "bg-cyan-500/10" },
            { title: "Healthy Foods", desc: "Complete nutritional and calorie transparency.", icon: Heart, color: "text-rose-400", bg: "bg-rose-500/10" },
            { title: "AI Personalized Experience", desc: "Customized menus based on diet goals and allergen restrictions.", icon: Sparkles, color: "text-orange-400", bg: "bg-orange-500/10 shadow-[0_0_15px_rgba(249,115,22,0.15)]" },
          ].map((item, i) => (
            <div key={i} className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-6 hover:bg-slate-800 transition-colors flex flex-col justify-between">
              <div className={`p-3 rounded-xl ${item.bg} ${item.color} w-fit mb-4`}>
                <item.icon size={22} />
              </div>
              <div>
                <h3 className="text-base font-bold text-white mb-2">{item.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Today's Special & AI Personalized Recommends side-by-side */}
      <section className="py-20 bg-slate-900/40 border-y border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Today's Special (col-span-2) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <Flame className="text-orange-500 fill-orange-500" size={20} /> Today's Offer
              </h3>
              <span className="text-xs font-bold text-orange-400 bg-orange-500/10 px-3 py-1 rounded-full border border-orange-500/20 uppercase tracking-wider">
                Special
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {todaysSpecials.map((food) => (
                <div key={food.id} className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl overflow-hidden hover:border-orange-500/30 transition-all flex flex-col justify-between group">
                  <div className="relative w-full aspect-video">
                    <Image src={food.image} alt={food.name} fill className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <h3 className="text-base font-bold text-white group-hover:text-orange-400 transition-colors line-clamp-1">{food.name}</h3>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2">{food.description}</p>
                    </div>
                    <div className="flex items-center justify-between mt-auto">
                      <span className="text-base font-extrabold text-emerald-400">${food.price}</span>
                      <span className="flex items-center gap-1 text-xs text-amber-400 font-bold"><Star size={12} className="fill-current" /> {food.rating}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Personalized recommendation (col-span-1) */}
          <div className="lg:col-span-1">
            <div className="bg-slate-800/50 backdrop-blur-md border border-orange-500/20 rounded-2xl p-6 relative overflow-hidden group h-full flex flex-col justify-between shadow-[0_0_30px_rgba(249,115,22,0.15)]">
              <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-[80px] pointer-events-none" />

              <div className="relative z-10 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-orange-500/20 text-orange-400 rounded-xl shadow-[0_0_15px_rgba(249,115,22,0.3)]">
                        <Brain size={24} />
                      </div>
                      <div>
                        <h2 className="text-lg font-bold text-white tracking-tight">FlavorMind AI Recommends</h2>
                        <p className="text-xs text-slate-400">Diet-aligned suggestions for you.</p>
                      </div>
                    </div>
                    <span className="shrink-0 bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                      <Zap size={10} className="fill-amber-400" /> Coming Soon
                    </span>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-700/50">
                      <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Recommended for Burger Lovers</span>
                      <p className="text-sm text-slate-200">Truffle Beef Burger Combo (Save 15%)</p>
                    </div>
                    <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-700/50">
                      <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Healthy Lunch choice</span>
                      <p className="text-sm text-slate-200">Avocado Quinoa Bowl + Fresh Orange Vinaigrette</p>
                    </div>
                    <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-700/50">
                      <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Chef's Dinner Pick</span>
                      <p className="text-sm text-slate-200">Wild Mushroom Risotto with White Truffle Oil</p>
                    </div>
                  </div>
                </div>

                <Link href="/menu" className="w-full text-center py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-xs font-bold transition-all shadow-lg shadow-orange-500/20 mt-6 block">
                  Explore Full Menu
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs font-bold text-orange-400 bg-orange-500/10 px-3 py-1 rounded-full border border-orange-500/20 uppercase tracking-wider">
            Most Ordered
          </span>
          <h2 className="text-3xl font-bold text-white tracking-tight">Best Sellers</h2>
          <p className="text-slate-400 text-sm">Delicious customer favorites ordered daily.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((food) => (
            <div key={food.id} className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl overflow-hidden hover:border-orange-500/30 transition-all flex flex-col justify-between group">
              <div className="relative w-full aspect-video">
                <Image src={food.image} alt={food.name} fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="text-base font-bold text-white group-hover:text-orange-400 transition-colors line-clamp-1">{food.name}</h3>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2">{food.description}</p>
                </div>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-base font-extrabold text-emerald-400">${food.price}</span>
                  <span className="flex items-center gap-1 text-xs text-amber-400 font-bold"><Star size={12} className="fill-current" /> {food.rating}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-20 bg-slate-900/40 border-y border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-16">
            <span className="text-xs font-bold text-orange-400 bg-orange-500/10 px-3 py-1 rounded-full border border-orange-500/20 uppercase tracking-wider">
              Reviews
            </span>
            <h2 className="text-3xl font-bold text-white tracking-tight">Customer Testimonials</h2>
            <p className="text-slate-400 text-sm">Read stories from food lovers who dined with us.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((test, i) => (
              <div key={i} className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-6 flex flex-col justify-between">
                <p className="text-slate-300 italic text-sm leading-relaxed mb-6">
                  "{test.comment}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden border border-slate-700">
                    <Image src={test.avatar} alt={test.name} fill className="object-cover" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{test.name}</h4>
                    <div className="flex items-center text-amber-400 gap-0.5 mt-0.5">
                      <Star size={10} className="fill-current" />
                      <span className="text-[11px] font-bold">{test.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Blogs */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs font-bold text-orange-400 bg-orange-500/10 px-3 py-1 rounded-full border border-orange-500/20 uppercase tracking-wider">
            Blogs
          </span>
          <h2 className="text-3xl font-bold text-white tracking-tight">Latest Culinary Stories</h2>
          <p className="text-slate-400 text-sm">Learn recipes, healthy food tips, and stories.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {latestBlogs.map((blog) => (
            <div key={blog.id} className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl overflow-hidden hover:border-orange-500/30 transition-all flex flex-col justify-between group">
              <div className="relative w-full aspect-video">
                <Image src={blog.coverImage} alt={blog.title} fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <span className="text-[10px] font-bold text-orange-400 bg-orange-500/10 px-2 py-0.5 rounded border border-orange-500/20 w-fit block mb-2">
                    {blog.category}
                  </span>
                  <h3 className="text-base font-bold text-white group-hover:text-orange-400 transition-colors line-clamp-2 leading-snug">
                    {blog.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">{blog.shortDescription}</p>
                </div>
                <div className="flex items-center justify-between border-t border-slate-700/50 pt-4 mt-auto">
                  <span className="text-[10px] text-slate-500 font-medium flex items-center gap-1"><Clock size={10} /> {blog.readingTime}</span>
                  <Link
                    href={`/blogs/${blog.id.replace('BLOG-', '')}`}
                    className="text-xs font-bold text-orange-400 hover:text-orange-300 flex items-center gap-1"
                  >
                    Read More <ArrowRight size={10} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <ChatAssistant></ChatAssistant>
      {/* Newsletter */}
      <section className="py-20 border-t border-slate-900">
        <PublicNewsletter />
      </section>

    </div>
  );
}
