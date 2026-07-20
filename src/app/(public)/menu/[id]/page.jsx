import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, Star, Flame, FlameKind, Sparkles, Zap, Award, BarChart3, MessageSquare } from "lucide-react";
import PublicNavbar from "@/components/public/Navbar";
import { mockFoods } from "@/data/foods";
import Image from "next/image";

export default async function FoodDetailsPage({ params }) {
  const { id } = await params;
  const food = mockFoods.find(f => f.id === id);

  if (!food) {
    notFound();
  }

  // Get related foods from same category
  const relatedFoods = mockFoods.filter(f => f.category === food.category && f.id !== food.id).slice(0, 3);

  return (
    <div className="bg-slate-950 min-h-screen text-slate-100 font-sans">
      <PublicNavbar />

      <main className="p-6 max-w-7xl mx-auto space-y-6">
        
        {/* Back navigation */}
        <div>
          <Link href="/menu" className="flex items-center gap-2 px-3 py-2 bg-slate-800/80 hover:bg-slate-700 border border-slate-700/50 rounded-xl text-slate-300 hover:text-white transition-colors text-xs font-semibold w-fit">
            <ArrowLeft size={14} /> Back to Menu
          </Link>
        </div>

        {/* Top Split: Gallery vs Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Gallery / Cover Image */}
          <div className="space-y-4">
            <div className="relative w-full aspect-square md:h-[450px] rounded-2xl overflow-hidden border border-slate-700/50 bg-slate-900">
              <Image src={food.image} alt={food.name} fill className="object-cover" />
              {food.todaySpecial && (
                <span className="absolute top-4 left-4 text-xs font-bold text-orange-400 bg-orange-500/10 px-3 py-1 rounded-full border border-orange-500/20 backdrop-blur-md flex items-center gap-1 uppercase tracking-wider">
                  <Flame size={12} className="fill-orange-400" /> Special Offer
                </span>
              )}
            </div>

            {/* Gallery Thumbnails (Simulated) */}
            <div className="flex gap-3 overflow-x-auto pb-2">
              {[food.image, food.image, food.image].map((img, idx) => (
                <div key={idx} className="relative w-24 h-20 rounded-xl overflow-hidden border border-slate-700/50 shrink-0 cursor-pointer hover:border-orange-500 transition-colors">
                  <Image src={img} alt="Thumbnail preview" fill className="object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Food Information */}
          <div className="space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div>
                <span className="text-xs font-semibold text-orange-400 bg-orange-500/10 px-2.5 py-1 rounded border border-orange-500/20 uppercase tracking-wider">
                  {food.category}
                </span>
                <h1 className="text-3xl md:text-4xl font-extrabold text-white mt-3 leading-tight tracking-tight">
                  {food.name}
                </h1>
              </div>

              {/* Stats badges */}
              <div className="flex flex-wrap gap-3">
                <div className="bg-slate-900 border border-slate-700/50 rounded-xl px-4 py-2 flex items-center gap-2">
                  <Star size={14} className="text-amber-400 fill-amber-400" />
                  <span className="text-xs text-slate-300 font-bold">{food.rating} Rating</span>
                </div>
                <div className="bg-slate-900 border border-slate-700/50 rounded-xl px-4 py-2 flex items-center gap-2">
                  <Clock size={14} className="text-blue-400" />
                  <span className="text-xs text-slate-300 font-semibold">{food.cookingTime} mins prep</span>
                </div>
                <div className="bg-slate-900 border border-slate-700/50 rounded-xl px-4 py-2 flex items-center gap-2">
                  <BarChart3 size={14} className="text-purple-400" />
                  <span className="text-xs text-slate-300 font-semibold">{food.calories} calories</span>
                </div>
              </div>

              <div className="h-px bg-slate-800/50 w-full" />

              <div>
                <span className="text-xs text-slate-500 block font-semibold uppercase tracking-wider">Price</span>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-3xl font-extrabold text-emerald-400">${food.price}</span>
                  {food.discountPrice && (
                    <span className="text-lg text-slate-500 line-through">${food.discountPrice}</span>
                  )}
                </div>
              </div>

              <div>
                <span className="text-xs text-slate-500 block font-semibold uppercase tracking-wider mb-2">Description</span>
                <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                  {food.description}
                </p>
              </div>
            </div>

            <div className="pt-4 grid grid-cols-1 md:grid-cols-2 gap-4 mt-auto">
              <div className="bg-slate-900 border border-slate-700/50 rounded-2xl p-4">
                <span className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Nutrition Facts</span>
                <div className="grid grid-cols-2 gap-2 text-xs text-slate-300">
                  <div className="flex justify-between"><span>Protein</span><span className="font-bold text-white">{food.nutrition?.protein || "N/A"}</span></div>
                  <div className="flex justify-between"><span>Fat</span><span className="font-bold text-white">{food.nutrition?.fat || "N/A"}</span></div>
                  <div className="flex justify-between"><span>Carbs</span><span className="font-bold text-white">{food.nutrition?.carbs || "N/A"}</span></div>
                  <div className="flex justify-between"><span>Calories</span><span className="font-bold text-white">{food.nutrition?.calories || "N/A"}</span></div>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-700/50 rounded-2xl p-4">
                <span className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Ingredients</span>
                <div className="flex flex-wrap gap-1.5">
                  {food.ingredients?.map((ing, i) => (
                    <span key={i} className="bg-slate-800 text-slate-300 border border-slate-700/50 px-2 py-0.5 rounded text-[10px]">
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom split: Reviews vs AI Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
          
          {/* Reviews Preview (col-span-2) */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <MessageSquare className="text-orange-400" size={20} /> Customer Reviews
            </h3>

            <div className="divide-y divide-slate-800 border border-slate-700/50 rounded-2xl overflow-hidden bg-slate-800/40 backdrop-blur-md">
              {food.reviews && food.reviews.length > 0 ? (
                food.reviews.map((rev) => (
                  <div key={rev.id} className="p-5 space-y-3">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h4 className="text-sm font-bold text-slate-200">{rev.author}</h4>
                        <span className="text-[10px] text-slate-500">{rev.date}</span>
                      </div>
                      <div className="flex items-center text-amber-400 font-bold gap-0.5 text-xs bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                        <Star size={10} className="fill-current" /> {rev.rating}
                      </div>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      "{rev.comment}"
                    </p>
                  </div>
                ))
              ) : (
                <div className="p-6 text-center text-slate-500 text-sm">
                  No reviews available for this dish yet.
                </div>
              )}
            </div>
          </div>

          {/* AI Helper Panel (col-span-1) */}
          <div className="lg:col-span-1">
            <div className="bg-slate-800/50 backdrop-blur-md border border-orange-500/20 rounded-2xl p-6 relative overflow-hidden group h-full flex flex-col justify-between shadow-[0_0_30px_rgba(249,115,22,0.15)]">
              <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-[80px] pointer-events-none" />
              
              <div className="relative z-10 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-orange-500/20 text-orange-400 rounded-xl">
                        <Sparkles size={22} />
                      </div>
                      <div>
                        <h2 className="text-lg font-bold text-white tracking-tight">AI Dining Assistant</h2>
                        <p className="text-xs text-slate-400">FlavorMind assistant details console.</p>
                      </div>
                    </div>
                    <span className="shrink-0 bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                      <Zap size={10} className="fill-amber-400" /> Coming Soon
                    </span>
                  </div>

                  <div className="space-y-4 mb-6">
                    {["Generate Better Description", "AI Food Recommendation", "Review Summary", "Healthier Alternative"].map((act, i) => (
                      <button 
                        key={i}
                        disabled
                        className="w-full flex items-center gap-2 p-3 bg-slate-900/60 border border-slate-700/50 rounded-xl text-slate-400 opacity-60 cursor-not-allowed hover:bg-slate-800 transition-colors text-xs font-semibold"
                      >
                        <Sparkles size={12} className="text-orange-400" /> {act}
                      </button>
                    ))}
                  </div>
                </div>

                <button disabled className="w-full py-3 bg-slate-900/60 border border-slate-700/50 text-slate-500 rounded-xl text-xs font-bold cursor-not-allowed hover:bg-slate-800 transition-colors">
                  Ask AI About Ingredients
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Related Foods grid */}
        {relatedFoods.length > 0 && (
          <section className="space-y-6 pt-12 border-t border-slate-900">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Award className="text-orange-400" size={20} /> You Might Also Like
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedFoods.map((rel) => (
                <div key={rel.id} className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl overflow-hidden hover:border-orange-500/30 transition-all flex flex-col justify-between group">
                  <div className="relative w-full aspect-video">
                    <Image src={rel.image} alt={rel.name} fill className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <h3 className="text-base font-bold text-white group-hover:text-orange-400 transition-colors line-clamp-1">{rel.name}</h3>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2">{rel.description}</p>
                    </div>
                    <div className="flex items-center justify-between border-t border-slate-700/30 pt-3">
                      <span className="text-sm font-extrabold text-emerald-400">${rel.price}</span>
                      <span className="flex items-center gap-1 text-xs text-amber-400 font-bold"><Star size={12} className="fill-current" /> {rel.rating}</span>
                    </div>
                    <Link 
                      href={`/menu/${rel.id}`} 
                      className="w-full text-center py-2 bg-slate-900 border border-slate-700 hover:bg-slate-800 text-slate-200 rounded-xl text-xs font-bold transition-all block"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

      </main>
    </div>
  );
}
