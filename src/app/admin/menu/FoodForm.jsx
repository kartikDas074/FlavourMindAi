'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FOOD_CATEGORIES } from '../../../data/foods';

export default function FoodForm({ initialData, mode = 'add', onSave }) {
  const router = useRouter();

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    category: 'Main Course',
    price: '',
    discountPrice: '',
    calories: '',
    cookingTime: '',
    servingSize: '',
    description: '',
    fullDescription: '',
    ingredients: [],
    image: '',
    status: 'available',
    todaySpecial: false,
    featured: false,
    recommended: false,
    nutrition: {
      protein: '',
      carbs: '',
      fat: '',
      calories: ''
    }
  });

  // Ingredient Input State
  const [ingredientInput, setIngredientInput] = useState('');

  // Populate data in edit mode
  useEffect(() => {
    if (initialData) {
      setFormData({
        ...initialData,
        price: initialData.price || '',
        discountPrice: initialData.discountPrice || '',
        calories: initialData.calories || '',
        cookingTime: initialData.cookingTime || '',
        servingSize: initialData.servingSize || '',
        description: initialData.description || '',
        fullDescription: initialData.fullDescription || initialData.description || '',
        ingredients: initialData.ingredients || [],
        image: initialData.image || '',
        status: initialData.status || 'available',
        todaySpecial: !!initialData.todaySpecial,
        featured: !!initialData.featured,
        recommended: !!initialData.recommended,
        nutrition: {
          protein: initialData.nutrition?.protein || '',
          carbs: initialData.nutrition?.carbs || '',
          fat: initialData.nutrition?.fat || '',
          calories: initialData.nutrition?.calories || initialData.calories || ''
        }
      });
    }
  }, [initialData]);

  // Handle generic inputs
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Handle nutrition inputs
  const handleNutritionChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      nutrition: {
        ...prev.nutrition,
        [name]: value
      }
    }));
  };

  // Add Ingredient Tag
  const handleAddIngredient = (e) => {
    e.preventDefault();
    const val = ingredientInput.trim();
    if (val && !formData.ingredients.includes(val)) {
      setFormData((prev) => ({
        ...prev,
        ingredients: [...prev.ingredients, val]
      }));
      setIngredientInput('');
    }
  };

  // Remove Ingredient Tag
  const handleRemoveIngredient = (indexToRemove) => {
    setFormData((prev) => ({
      ...prev,
      ingredients: prev.ingredients.filter((_, idx) => idx !== indexToRemove)
    }));
  };

  // Handle Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSave) {
      onSave(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full text-zinc-200 font-sans">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: Inputs and Sections */}
        <div className="lg:col-span-8 space-y-8">

          {/* SECTION 1: Basic Information */}
          <div className="bg-zinc-900/60 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-6">
            <div className="flex items-center space-x-2 border-b border-zinc-800 pb-3">
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
              <h2 className="text-lg font-semibold tracking-wide uppercase text-zinc-100">Basic Information</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col space-y-1">
                <label className="text-xs font-semibold text-zinc-400 uppercase">Food Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Garlic Butter Salmon"
                  className="bg-zinc-950/80 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 transition-colors"
                />
              </div>

              <div className="flex flex-col space-y-1">
                <label className="text-xs font-semibold text-zinc-400 uppercase">Category *</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="bg-zinc-950/80 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 transition-colors text-zinc-300"
                >
                  {FOOD_CATEGORIES.filter(cat => cat !== 'All').map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col space-y-1">
                <label className="text-xs font-semibold text-zinc-400 uppercase">Base Price ($) *</label>
                <input
                  type="number"
                  step="0.01"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  required
                  placeholder="24.99"
                  className="bg-zinc-950/80 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 transition-colors"
                />
              </div>

              <div className="flex flex-col space-y-1">
                <label className="text-xs font-semibold text-zinc-400 uppercase">Discount Price ($)</label>
                <input
                  type="number"
                  step="0.01"
                  name="discountPrice"
                  value={formData.discountPrice}
                  onChange={handleChange}
                  placeholder="e.g. 19.99 (Optional)"
                  className="bg-zinc-950/80 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 transition-colors"
                />
              </div>

              <div className="flex flex-col space-y-1">
                <label className="text-xs font-semibold text-zinc-400 uppercase">Calories (kcal) *</label>
                <input
                  type="number"
                  name="calories"
                  value={formData.calories}
                  onChange={handleChange}
                  required
                  placeholder="e.g. 450"
                  className="bg-zinc-950/80 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 transition-colors"
                />
              </div>

              <div className="flex flex-col space-y-1">
                <label className="text-xs font-semibold text-zinc-400 uppercase">Cooking Time (minutes) *</label>
                <input
                  type="number"
                  name="cookingTime"
                  value={formData.cookingTime}
                  onChange={handleChange}
                  required
                  placeholder="e.g. 15"
                  className="bg-zinc-950/80 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 transition-colors"
                />
              </div>

              <div className="flex flex-col space-y-1 md:col-span-2">
                <label className="text-xs font-semibold text-zinc-400 uppercase">Serving Size</label>
                <input
                  type="text"
                  name="servingSize"
                  value={formData.servingSize}
                  onChange={handleChange}
                  placeholder="e.g. 1 bowl (350g) or 2 pieces"
                  className="bg-zinc-950/80 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 transition-colors"
                />
              </div>
            </div>
          </div>

          {/* SECTION 2: Description */}
          <div className="bg-zinc-900/60 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-6">
            <div className="flex items-center space-x-2 border-b border-zinc-800 pb-3">
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
              <h2 className="text-lg font-semibold tracking-wide uppercase text-zinc-100">Food Description</h2>
            </div>

            <div className="space-y-4">
              <div className="flex flex-col space-y-1">
                <label className="text-xs font-semibold text-zinc-400 uppercase">Short Description *</label>
                <input
                  type="text"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  maxLength={160}
                  placeholder="Brief summary for list/card views (max 160 characters)"
                  className="bg-zinc-950/80 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 transition-colors"
                />
              </div>

              <div className="flex flex-col space-y-1">
                <label className="text-xs font-semibold text-zinc-400 uppercase">Full Detailed Description</label>
                <textarea
                  name="fullDescription"
                  value={formData.fullDescription}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Elaborate details including unique flavors, chef's touch, and food background"
                  className="bg-zinc-950/80 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 transition-colors resize-none"
                />
              </div>
            </div>
          </div>

          {/* SECTION 3: Ingredients */}
          <div className="bg-zinc-900/60 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-6">
            <div className="flex items-center space-x-2 border-b border-zinc-800 pb-3">
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
              <h2 className="text-lg font-semibold tracking-wide uppercase text-zinc-100">Ingredients</h2>
            </div>

            <div className="space-y-4">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={ingredientInput}
                  onChange={(e) => setIngredientInput(e.target.value)}
                  placeholder="Type an ingredient (e.g. Fresh Dill)"
                  className="flex-1 bg-zinc-950/80 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 transition-colors"
                />
                <button
                  type="button"
                  onClick={handleAddIngredient}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-600 active:scale-95 text-white font-medium rounded-lg text-sm transition-all"
                >
                  Add
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {formData.ingredients.length === 0 ? (
                  <p className="text-xs text-zinc-500 italic">No ingredients added yet. Please insert ingredients above.</p>
                ) : (
                  formData.ingredients.map((ing, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center space-x-1.5 px-3 py-1 bg-zinc-800 text-zinc-200 border border-zinc-700 rounded-full text-xs"
                    >
                      <span>{ing}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveIngredient(idx)}
                        className="text-zinc-400 hover:text-red-400 font-bold focus:outline-none"
                      >
                        &times;
                      </button>
                    </span>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* SECTION 4: Food Image */}
          <div className="bg-zinc-900/60 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-6">
            <div className="flex items-center space-x-2 border-b border-zinc-800 pb-3">
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
              <h2 className="text-lg font-semibold tracking-wide uppercase text-zinc-100">Food Image</h2>
            </div>

            <div className="space-y-4">
              <div className="flex flex-col space-y-1">
                <label className="text-xs font-semibold text-zinc-400 uppercase">Image URL</label>
                <input
                  type="text"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="https://images.unsplash.com/..."
                  className="bg-zinc-950/80 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 transition-colors"
                />
              </div>

              <div className="border-2 border-dashed border-zinc-800 rounded-xl p-4 flex items-center justify-center bg-zinc-950/40 min-h-[200px]">
                {formData.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={formData.image}
                    alt="Food preview"
                    className="max-h-[220px] object-cover rounded-lg shadow-md"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80';
                    }}
                  />
                ) : (
                  <div className="text-center text-zinc-500 space-y-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-zinc-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p className="text-xs">No image provided. Default placeholder will show.</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* SECTION 5: Food Status */}
          <div className="bg-zinc-900/60 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-6">
            <div className="flex items-center space-x-2 border-b border-zinc-800 pb-3">
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
              <h2 className="text-lg font-semibold tracking-wide uppercase text-zinc-100">Food Status & Flags</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col space-y-1">
                <label className="text-xs font-semibold text-zinc-400 uppercase">Availability Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="bg-zinc-950/80 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 transition-colors text-zinc-300"
                >
                  <option value="available">Available</option>
                  <option value="unavailable">Unavailable</option>
                </select>
              </div>

              <div className="flex flex-col justify-end space-y-3 pb-1">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="todaySpecial"
                    checked={formData.todaySpecial}
                    onChange={handleChange}
                    className="w-4 h-4 text-amber-500 bg-zinc-950 border-zinc-800 rounded focus:ring-amber-500 focus:ring-offset-zinc-900"
                  />
                  <span className="text-sm text-zinc-300 font-medium select-none">Today's Special</span>
                </label>

                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="featured"
                    checked={formData.featured}
                    onChange={handleChange}
                    className="w-4 h-4 text-amber-500 bg-zinc-950 border-zinc-800 rounded focus:ring-amber-500 focus:ring-offset-zinc-900"
                  />
                  <span className="text-sm text-zinc-300 font-medium select-none">Featured Food</span>
                </label>

                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="recommended"
                    checked={formData.recommended}
                    onChange={handleChange}
                    className="w-4 h-4 text-amber-500 bg-zinc-950 border-zinc-800 rounded focus:ring-amber-500 focus:ring-offset-zinc-900"
                  />
                  <span className="text-sm text-zinc-300 font-medium select-none">AI Recommended</span>
                </label>
              </div>
            </div>
          </div>

          {/* SECTION 6: Nutrition Information */}
          <div className="bg-zinc-900/60 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-6">
            <div className="flex items-center space-x-2 border-b border-zinc-800 pb-3">
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
              <h2 className="text-lg font-semibold tracking-wide uppercase text-zinc-100">Nutrition Information</h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="flex flex-col space-y-1">
                <label className="text-[10px] font-bold text-zinc-400 uppercase">Protein (g)</label>
                <input
                  type="text"
                  name="protein"
                  value={formData.nutrition.protein}
                  onChange={handleNutritionChange}
                  placeholder="e.g. 24g"
                  className="bg-zinc-950/80 border border-zinc-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 transition-colors"
                />
              </div>

              <div className="flex flex-col space-y-1">
                <label className="text-[10px] font-bold text-zinc-400 uppercase">Carbs (g)</label>
                <input
                  type="text"
                  name="carbs"
                  value={formData.nutrition.carbs}
                  onChange={handleNutritionChange}
                  placeholder="e.g. 45g"
                  className="bg-zinc-950/80 border border-zinc-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 transition-colors"
                />
              </div>

              <div className="flex flex-col space-y-1">
                <label className="text-[10px] font-bold text-zinc-400 uppercase">Fat (g)</label>
                <input
                  type="text"
                  name="fat"
                  value={formData.nutrition.fat}
                  onChange={handleNutritionChange}
                  placeholder="e.g. 12g"
                  className="bg-zinc-950/80 border border-zinc-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 transition-colors"
                />
              </div>

              <div className="flex flex-col space-y-1">
                <label className="text-[10px] font-bold text-zinc-400 uppercase">Calories (kcal)</label>
                <input
                  type="text"
                  name="calories"
                  value={formData.nutrition.calories}
                  onChange={handleNutritionChange}
                  placeholder="e.g. 450"
                  className="bg-zinc-950/80 border border-zinc-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 transition-colors"
                />
              </div>
            </div>
          </div>

          {/* SECTION 7: AI Assistant */}
          {/* <div className="bg-gradient-to-br from-zinc-900 to-amber-950/20 backdrop-blur-xl border border-zinc-800/80 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <div className="flex items-center space-x-2">
                <span className="text-lg">✨</span>
                <h2 className="text-lg font-semibold tracking-wide uppercase text-amber-200">AI Assistant</h2>
              </div>
              <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2.5 py-0.5 rounded text-[10px] uppercase font-bold tracking-widest">
                Coming Soon
              </span>
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed">
              FlavorMind AI integrates descriptive deep-learning models to auto-write compelling menus, suggest recipes, and match ideal SEO titles.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                disabled
                className="flex items-center justify-center space-x-2 px-4 py-2.5 bg-zinc-850 hover:bg-zinc-800 text-zinc-400 font-medium rounded-lg text-xs border border-zinc-800 cursor-not-allowed transition-colors"
              >
                <span>✨ Generate Menu Description</span>
              </button>
              <button
                type="button"
                disabled
                className="flex items-center justify-center space-x-2 px-4 py-2.5 bg-zinc-850 hover:bg-zinc-800 text-zinc-400 font-medium rounded-lg text-xs border border-zinc-800 cursor-not-allowed transition-colors"
              >
                <span>✨ Improve Description</span>
              </button>
              <button
                type="button"
                disabled
                className="flex items-center justify-center space-x-2 px-4 py-2.5 bg-zinc-850 hover:bg-zinc-800 text-zinc-400 font-medium rounded-lg text-xs border border-zinc-800 cursor-not-allowed transition-colors"
              >
                <span>✨ Suggest Ingredients</span>
              </button>
              <button
                type="button"
                disabled
                className="flex items-center justify-center space-x-2 px-4 py-2.5 bg-zinc-850 hover:bg-zinc-800 text-zinc-400 font-medium rounded-lg text-xs border border-zinc-800 cursor-not-allowed transition-colors"
              >
                <span>✨ Generate SEO Description</span>
              </button>
            </div>
          </div> */}

          {/* BOTTOM BUTTONS */}
          <div className="flex items-center justify-end space-x-4 pt-4 border-t border-zinc-800">
            <Link
              href="/admin/menu"
              className="px-6 py-2.5 rounded-lg border border-zinc-800 hover:border-zinc-700 bg-zinc-950/40 text-zinc-400 hover:text-zinc-200 text-sm font-medium transition-colors"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-600 active:scale-98 text-white text-sm font-semibold shadow-lg shadow-amber-500/20 transition-all"
            >
              {mode === 'add' ? 'Save Food' : 'Update Food'}
            </button>
          </div>

        </div>

        {/* RIGHT COLUMN: Live Preview */}
        <div className="lg:col-span-4 lg:sticky lg:top-8 space-y-4">
          <div className="bg-zinc-900/40 border border-zinc-850 rounded-2xl p-4 shadow-xl">
            <h3 className="text-sm font-bold uppercase text-zinc-400 tracking-wider mb-4 text-center">Live Preview</h3>

            {/* Realtime rendering card */}
            <div className="bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden shadow-2xl transition-all duration-300 hover:border-amber-500/40 group">
              <div className="relative h-48 w-full bg-zinc-900 flex items-center justify-center">
                {formData.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={formData.image}
                    alt={formData.name || 'Preview'}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80';
                    }}
                  />
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-zinc-850" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                )}

                {/* Today's Special Badge */}
                {formData.todaySpecial && (
                  <span className="absolute top-3 left-3 bg-amber-500 text-zinc-950 font-bold px-2 py-0.5 rounded text-[10px] shadow-lg">
                    TODAY'S SPECIAL
                  </span>
                )}

                {/* Category tag */}
                <span className="absolute bottom-3 right-3 bg-zinc-950/80 backdrop-blur text-amber-400 font-medium px-2 py-0.5 border border-zinc-800 rounded text-[10px]">
                  {formData.category}
                </span>
              </div>

              <div className="p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <h4 className="font-bold text-zinc-100 text-base line-clamp-1 group-hover:text-amber-400 transition-colors">
                    {formData.name || 'Food Name Placeholder'}
                  </h4>
                  <div className="text-right">
                    {formData.discountPrice ? (
                      <div className="flex items-baseline space-x-1.5">
                        <span className="text-sm text-zinc-500 line-through">${parseFloat(formData.price || 0).toFixed(2)}</span>
                        <span className="font-bold text-amber-500 text-base">${parseFloat(formData.discountPrice).toFixed(2)}</span>
                      </div>
                    ) : (
                      <span className="font-bold text-amber-500 text-base">${parseFloat(formData.price || 0).toFixed(2)}</span>
                    )}
                  </div>
                </div>

                <p className="text-xs text-zinc-400 line-clamp-2 min-h-[2rem]">
                  {formData.description || 'Provide a short description on the form to preview the details of this item...'}
                </p>

                <div className="flex items-center justify-between text-[11px] text-zinc-500 border-t border-zinc-900 pt-3">
                  <span className="flex items-center space-x-1">
                    <span>⏱️</span>
                    <span>{formData.cookingTime || '--'} mins</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <span>🔥</span>
                    <span>{formData.calories || '--'} kcal</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <span>📦</span>
                    <span>{formData.servingSize || '--'}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </form>
  );
}
