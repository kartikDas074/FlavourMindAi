"use client";

import Image from "next/image";
import { User, Mail, Phone, Calendar, MapPin, Heart, Edit2, ShieldAlert, Sparkles, Zap, ShoppingBag, MessageSquare, DollarSign, ChefHat } from "lucide-react";

export default function ProfilePage() {
  const user = {
    name: "Alex Mercer",
    avatar: "https://i.pravatar.cc/150?u=alexmercer",
    email: "alex.mercer@example.com",
    phone: "+1 (555) 019-2834",
    dob: "October 14, 1994",
    gender: "Male",
    address: "742 Evergreen Terrace, Springfield",
    favoriteCuisine: "Italian & Mexican",
    stats: {
      orders: 48,
      favorites: 12,
      reviews: 9,
      spent: 1150.75
    },
    preferences: {
      spicyLevel: "Medium Spicy",
      vegetarian: "No",
      allergies: "Nuts (Peanut oil)",
      preferredPayment: "Card (Visa ending in 4242)"
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">My Profile</h1>
          <p className="text-slate-400 mt-1 text-sm">Manage your personal information and preferences.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-sm font-medium transition-all shadow-[0_0_15px_rgba(249,115,22,0.3)]">
            <Edit2 size={16} /> Edit Profile
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-slate-800/80 hover:bg-slate-700 border border-slate-700/50 rounded-xl text-slate-200 text-sm font-medium transition-all">
            Change Password
          </button>
        </div>
      </div>

      {/* Grid: Details & Stats vs AI Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side: Stats & Personal Info (col-span-2) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { title: "Total Orders", value: user.stats.orders, icon: ShoppingBag, color: "text-blue-400", bg: "bg-blue-500/10" },
              { title: "Favorites", value: user.stats.favorites, icon: Heart, color: "text-rose-400", bg: "bg-rose-500/10" },
              { title: "Reviews Left", value: user.stats.reviews, icon: MessageSquare, color: "text-purple-400", bg: "bg-purple-500/10" },
              { title: "Total Spending", value: `$${user.stats.spent.toFixed(2)}`, icon: DollarSign, color: "text-emerald-400", bg: "bg-emerald-500/10" }
            ].map((stat, idx) => (
              <div key={idx} className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-5 hover:bg-slate-800 transition-colors flex items-center gap-4">
                <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                  <stat.icon size={20} />
                </div>
                <div>
                  <h4 className="text-slate-400 text-xs font-semibold uppercase tracking-wider">{stat.title}</h4>
                  <p className="text-lg font-bold text-white mt-0.5">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Personal Information & Preferences */}
          <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl overflow-hidden">
            <div className="p-6 border-b border-slate-700/50 bg-slate-900/20 flex items-center gap-4">
              <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-orange-500/50 shrink-0">
                <Image src={user.avatar} alt={user.name} fill className="object-cover" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">{user.name}</h2>
                <span className="text-xs text-orange-400 font-semibold bg-orange-500/10 px-2.5 py-0.5 rounded-md mt-1 inline-block">
                  Platinum Member
                </span>
              </div>
            </div>
            
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Personal Info fields */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Contact Details</h3>
                <div className="flex items-center gap-3 text-sm">
                  <Mail size={16} className="text-slate-500" />
                  <div>
                    <span className="block text-xs text-slate-500">Email Address</span>
                    <span className="text-slate-200">{user.email}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Phone size={16} className="text-slate-500" />
                  <div>
                    <span className="block text-xs text-slate-500">Phone Number</span>
                    <span className="text-slate-200">{user.phone}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Calendar size={16} className="text-slate-500" />
                  <div>
                    <span className="block text-xs text-slate-500">Date of Birth</span>
                    <span className="text-slate-200">{user.dob}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <MapPin size={16} className="text-slate-500" />
                  <div>
                    <span className="block text-xs text-slate-500">Delivery Address</span>
                    <span className="text-slate-200">{user.address}</span>
                  </div>
                </div>
              </div>

              {/* Preferences fields */}
              <div className="space-y-4 md:border-l md:border-slate-700/50 md:pl-6">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Dining Preferences</h3>
                <div className="flex items-center gap-3 text-sm">
                  <ChefHat size={16} className="text-slate-500" />
                  <div>
                    <span className="block text-xs text-slate-500">Favorite Cuisine</span>
                    <span className="text-slate-200">{user.favoriteCuisine}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Sparkles size={16} className="text-slate-500" />
                  <div>
                    <span className="block text-xs text-slate-500">Spicy Preference</span>
                    <span className="text-slate-200">{user.preferences.spicyLevel}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <ShieldAlert size={16} className="text-rose-500" />
                  <div>
                    <span className="block text-xs text-slate-500 text-rose-400">Allergies / Restrictions</span>
                    <span className="text-slate-200">{user.preferences.allergies}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <DollarSign size={16} className="text-slate-500" />
                  <div>
                    <span className="block text-xs text-slate-500">Preferred Payment</span>
                    <span className="text-slate-200">{user.preferences.preferredPayment}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Side: AI Insights Card (col-span-1) */}
        <div className="lg:col-span-1">
          <div className="bg-slate-800/50 backdrop-blur-md border border-orange-500/20 rounded-2xl p-6 relative overflow-hidden group h-full flex flex-col shadow-[0_0_30px_rgba(249,115,22,0.15)]">
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-[80px] pointer-events-none" />
            
            <div className="relative z-10 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-orange-500/20 text-orange-400 rounded-xl shadow-[0_0_15px_rgba(249,115,22,0.3)]">
                      <Sparkles size={24} />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-white tracking-tight">AI Preference Insights</h2>
                      <p className="text-xs text-slate-400">Personalized dietary suggestions by FlavorMind.</p>
                    </div>
                  </div>
                  <span className="shrink-0 bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                    <Zap size={10} className="fill-amber-400" /> Coming Soon
                  </span>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-700/50">
                    <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Favorite Foods</span>
                    <p className="text-sm text-slate-200">Truffle Beef Burger, Sourdough Margherita Pizza</p>
                  </div>
                  <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-700/50">
                    <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Recommended Cuisine</span>
                    <p className="text-sm text-slate-200">Tuscan Truffle Pasta (Matches preference for Italian & Medium Spicy)</p>
                  </div>
                  <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-700/50">
                    <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Healthier Alternatives</span>
                    <p className="text-sm text-slate-200">Grilled Salmon Bowl with Avocado Dressing</p>
                  </div>
                </div>
              </div>

              <button disabled className="w-full py-3 bg-slate-900/60 border border-slate-700/50 text-slate-500 rounded-xl text-xs font-bold cursor-not-allowed hover:bg-slate-800 transition-colors">
                Generate Complete Diet Plan
              </button>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
