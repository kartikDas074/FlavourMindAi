'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { toast } from 'react-toastify';
import { getCategories } from '@/lib/catagory';

export default function FoodForm({ initialData, mode = 'add', onSave }) {
    const [categoriesList, setCategoriesList] = useState([]);
    const [isNewCategory, setIsNewCategory] = useState(false);
    const [customCategory, setCustomCategory] = useState('');
    const [uploading, setUploading] = useState(false);
    const [ingredientInput, setIngredientInput] = useState('');

    // Form State
    const [formData, setFormData] = useState({
        name: '',
        category: '',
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

    // ব্যাকএন্ড থেকে ক্যাটাগরি নিয়ে আসা
    useEffect(() => {
        const fetchCats = async () => {
            try {
                const response = await getCategories();
                if (response?.success && Array.isArray(response.data)) {
                    setCategoriesList(response.data);
                    if (response.data.length > 0 && !initialData) {
                        setFormData(prev => ({ ...prev, category: response.data[0].name }));
                    }
                }
            } catch (err) {
                console.error("Failed to load categories from backend", err);
            }
        };
        fetchCats();
    }, [initialData]);

    // Edit মোডের ডাটা সেটআপ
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

    // Cloudinary Image Upload (Pure JS implementation)
    const handleFileChange = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // টেম্পোরারি লোকাল ইউআরএল দিয়ে সাথে সাথে প্রিভিউ আপডেট (Optional কিন্তু ইউজার ফ্রেন্ডলি)
        setFormData(prev => ({ ...prev, image: URL.createObjectURL(file) }));
        setUploading(true);

        const data = new FormData();
        data.append("file", file);
        data.append("upload_preset", `${process.env.NEXT_PUBLIC_UPLOAD_PRESET}`);
        data.append("cloud_name", `${process.env.NEXT_PUBLIC_CLOUD_NAME}`);

        try {
            const res = await fetch(
                `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUD_NAME}/image/upload`,
                { method: "POST", body: data }
            );
            const resData = await res.json();

            if (resData.secure_url) {
                setFormData(prev => ({
                    ...prev,
                    image: resData.secure_url // ক্লাউডিনারি ইউআরএল ফর্মে সেভ হচ্ছে
                }));
                toast.success("Avatar uploaded successfully!");
            } else {
                throw new Error("Upload failed");
            }
        } catch (error) {
            console.error("Cloudinary Upload Error:", error);
            toast.error("There is a problem in uploading the image");
        } finally {
            setUploading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        if (name === 'category') {
            if (value === 'Others') {
                setIsNewCategory(true);
                setFormData(prev => ({ ...prev, category: customCategory }));
            } else {
                setIsNewCategory(false);
                setFormData(prev => ({ ...prev, category: value }));
            }
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: type === 'checkbox' ? checked : value
            }));
        }
    };

    const handleCustomCategoryChange = (e) => {
        const val = e.target.value;
        setCustomCategory(val);
        setFormData(prev => ({ ...prev, category: val }));
    };

    const handleNutritionChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            nutrition: {
                ...prev.nutrition,
                [name]: value
            }
        }));
    };

    const handleAddIngredient = (e) => {
        e.preventDefault();
        const val = ingredientInput.trim();
        if (val && !formData.ingredients.includes(val)) {
            setFormData(prev => ({
                ...prev,
                ingredients: [...prev.ingredients, val]
            }));
            setIngredientInput('');
        }
    };

    const handleRemoveIngredient = (indexToRemove) => {
        setFormData(prev => ({
            ...prev,
            ingredients: prev.ingredients.filter((_, idx) => idx !== indexToRemove)
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (uploading) {
            toast.error("Please wait until the image finishes uploading!");
            return;
        }
        if (!formData.image) {
            toast.error("Please upload an image first.");
            return;
        }
        if (onSave) {
            const selectedCategoryObj = categoriesList.find(c => c.name === formData.category);
            onSave(formData, selectedCategoryObj, isNewCategory);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="w-full text-zinc-200 font-sans">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* LEFT COLUMN */}
                <div className="lg:col-span-8 space-y-8">

                    {/* Basic Info */}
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
                                    className="bg-zinc-950/80 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 transition-colors"
                                />
                            </div>

                            <div className="flex flex-col space-y-1">
                                <label className="text-xs font-semibold text-zinc-400 uppercase">Category *</label>
                                <select
                                    name="category"
                                    value={isNewCategory ? 'Others' : formData.category}
                                    onChange={handleChange}
                                    className="bg-zinc-950/80 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 transition-colors text-zinc-300"
                                >
                                    {categoriesList.map((cat) => (
                                        <option key={cat._id} value={cat.name}>{cat.name}</option>
                                    ))}
                                    <option value="Others">Others (Create New)</option>
                                </select>

                                {isNewCategory && (
                                    <input
                                        type="text"
                                        value={customCategory}
                                        onChange={handleCustomCategoryChange}
                                        required
                                        placeholder="Enter New Category Name"
                                        className="mt-2 bg-zinc-950/80 border border-amber-500/50 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-amber-500 transition-colors"
                                    />
                                )}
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
                                    className="bg-zinc-950/80 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 transition-colors"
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
                                    className="bg-zinc-950/80 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 transition-colors"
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
                                    className="bg-zinc-950/80 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 transition-colors"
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
                                    className="bg-zinc-950/80 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 transition-colors"
                                />
                            </div>

                            <div className="flex flex-col space-y-1 md:col-span-2">
                                <label className="text-xs font-semibold text-zinc-400 uppercase">Serving Size</label>
                                <input
                                    type="text"
                                    name="servingSize"
                                    value={formData.servingSize}
                                    onChange={handleChange}
                                    placeholder="e.g. 1 serving (12oz steak)"
                                    className="bg-zinc-950/80 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 transition-colors"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Description */}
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
                                    placeholder="Brief summary for list/card views"
                                    className="bg-zinc-950/80 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 transition-colors"
                                />
                            </div>
                            <div className="flex flex-col space-y-1">
                                <label className="text-xs font-semibold text-zinc-400 uppercase">Full Detailed Description</label>
                                <textarea
                                    name="fullDescription"
                                    value={formData.fullDescription}
                                    onChange={handleChange}
                                    rows={4}
                                    placeholder="Elaborate details including unique flavors and chef's touch"
                                    className="bg-zinc-950/80 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 transition-colors resize-none"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Ingredients */}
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
                                    placeholder="Type an ingredient"
                                    className="flex-1 bg-zinc-950/80 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 transition-colors"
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
                                    <p className="text-xs text-zinc-500 italic">No ingredients added yet.</p>
                                ) : (
                                    formData.ingredients.map((ing, idx) => (
                                        <span key={idx} className="inline-flex items-center space-x-1.5 px-3 py-1 bg-zinc-800 text-zinc-200 border border-zinc-700 rounded-full text-xs">
                                            <span>{ing}</span>
                                            <button type="button" onClick={() => handleRemoveIngredient(idx)} className="text-zinc-400 hover:text-red-400 font-bold focus:outline-none">&times;</button>
                                        </span>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Food Image Upload */}
                    <div className="bg-zinc-900/60 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-6">
                        <div className="flex items-center space-x-2 border-b border-zinc-800 pb-3">
                            <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
                            <h2 className="text-lg font-semibold tracking-wide uppercase text-zinc-100">Food Image (Cloudinary)</h2>
                        </div>
                        <div className="space-y-4">
                            <div className="flex flex-col space-y-1">
                                <label className="text-xs font-semibold text-zinc-400 uppercase">Upload Menu Image</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                    className="bg-zinc-950/80 border border-zinc-800 rounded-lg px-4 py-2 text-sm text-zinc-400 file:mr-4 file:py-1 file:px-3 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-zinc-800 file:text-zinc-200 hover:file:bg-zinc-700 transition-colors cursor-pointer"
                                />
                            </div>

                            <div className="border-2 border-dashed border-zinc-800 rounded-xl p-4 flex items-center justify-center bg-zinc-950/40 min-h-[200px] relative">
                                {uploading ? (
                                    <div className="text-center text-amber-500 space-y-2">
                                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-amber-500 mx-auto"></div>
                                        <p className="text-xs animate-pulse">Uploading to cloud server...</p>
                                    </div>
                                ) : formData.image ? (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img
                                        src={formData.image}
                                        alt="Food preview"
                                        className="max-h-[220px] object-cover rounded-lg shadow-md"
                                    />
                                ) : (
                                    <div className="text-center text-zinc-500 space-y-2">
                                        <p className="text-xs">No image uploaded yet. Cloudinary secure link will appear here.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Status & Badges */}
                    <div className="bg-zinc-900/60 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-6">
                        <div className="flex items-center space-x-2 border-b border-zinc-800 pb-3">
                            <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
                            <h2 className="text-lg font-semibold tracking-wide uppercase text-zinc-100">Status & Badges</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="flex flex-col space-y-1">
                                <label className="text-xs font-semibold text-zinc-400 uppercase">Availability</label>
                                <select
                                    name="status"
                                    value={formData.status}
                                    onChange={handleChange}
                                    className="bg-zinc-950/80 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm focus:outline-none text-zinc-300"
                                >
                                    <option value="available">Available</option>
                                    <option value="unavailable">Unavailable</option>
                                </select>
                            </div>
                            <div className="flex flex-col justify-end space-y-3 pb-1">
                                <label className="flex items-center space-x-3 cursor-pointer">
                                    <input type="checkbox" name="todaySpecial" checked={formData.todaySpecial} onChange={handleChange} className="w-4 h-4 text-amber-500 bg-zinc-950 border-zinc-800 rounded" />
                                    <span className="text-sm text-zinc-300 font-medium">Today's Special</span>
                                </label>
                                <label className="flex items-center space-x-3 cursor-pointer">
                                    <input type="checkbox" name="featured" checked={formData.featured} onChange={handleChange} className="w-4 h-4 text-amber-500 bg-zinc-950 border-zinc-800 rounded" />
                                    <span className="text-sm text-zinc-300 font-medium">Featured Food</span>
                                </label>
                                <label className="flex items-center space-x-3 cursor-pointer">
                                    <input type="checkbox" name="recommended" checked={formData.recommended} onChange={handleChange} className="w-4 h-4 text-amber-500 bg-zinc-950 border-zinc-800 rounded" />
                                    <span className="text-sm text-zinc-300 font-medium">AI Recommended</span>
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* Nutrition */}
                    <div className="bg-zinc-900/60 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-6">
                        <div className="flex items-center space-x-2 border-b border-zinc-800 pb-3">
                            <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
                            <h2 className="text-lg font-semibold tracking-wide uppercase text-zinc-100">Nutrition Details</h2>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {['protein', 'carbs', 'fat', 'calories'].map((nut) => (
                                <div key={nut} className="flex flex-col space-y-1">
                                    <label className="text-[10px] font-bold text-zinc-400 uppercase">{nut}</label>
                                    <input
                                        type="text"
                                        name={nut}
                                        value={formData.nutrition[nut]}
                                        onChange={handleNutritionChange}
                                        placeholder="e.g. 10g"
                                        className="bg-zinc-950/80 border border-zinc-800 rounded-lg px-3 py-2 text-sm focus:outline-none"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* AI Assistant Section (Commented Out) */}
                    {/* AI Section Block code ... */}

                    {/* ACTIONS */}
                    <div className="flex items-center justify-end space-x-4 pt-4 border-t border-zinc-800">
                        <Link href="/admin/menu" className="px-6 py-2.5 rounded-lg border border-zinc-800 text-zinc-400 text-sm font-medium transition-colors">
                            Cancel
                        </Link>
                        <button
                            type="submit"
                            disabled={uploading}
                            className={`px-6 py-2.5 rounded-lg text-white text-sm font-semibold shadow-lg transition-all ${uploading ? 'bg-zinc-700 cursor-not-allowed opacity-50' : 'bg-amber-500 hover:bg-amber-600 active:scale-98 shadow-amber-500/20'}`}
                        >
                            {uploading ? 'Uploading Image...' : mode === 'add' ? 'Save Food' : 'Update Food'}
                        </button>
                    </div>
                </div>

                {/* RIGHT COLUMN: Sticky Live Preview */}
                <div className="lg:col-span-4 lg:sticky lg:top-8 space-y-4">
                    <div className="bg-zinc-900/40 border border-zinc-850 rounded-2xl p-4 shadow-xl">
                        <h3 className="text-sm font-bold uppercase text-zinc-400 tracking-wider mb-4 text-center">Live Preview</h3>

                        <div className="bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden shadow-2xl transition-all duration-300 group">
                            <div className="relative h-48 w-full bg-zinc-900 flex items-center justify-center">
                                {formData.image ? (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img src={formData.image} alt={formData.name || 'Preview'} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                ) : (
                                    <div className="text-zinc-700 text-xs text-center">No Image Uploaded</div>
                                )}
                                {formData.todaySpecial && (
                                    <span className="absolute top-3 left-3 bg-amber-500 text-zinc-950 font-bold px-2 py-0.5 rounded text-[10px]">
                                        TODAY'S SPECIAL
                                    </span>
                                )}
                                <span className="absolute bottom-3 right-3 bg-zinc-950/80 backdrop-blur text-amber-400 font-medium px-2 py-0.5 border border-zinc-800 rounded text-[10px]">
                                    {formData.category || 'No Category'}
                                </span>
                            </div>

                            <div className="p-4 space-y-3">
                                <div className="flex items-start justify-between">
                                    <h4 className="font-bold text-zinc-100 text-base line-clamp-1">{formData.name || 'Food Name'}</h4>
                                    <span className="font-bold text-amber-500 text-base">${parseFloat(formData.price || 0).toFixed(2)}</span>
                                </div>
                                <p className="text-xs text-zinc-400 line-clamp-2 min-h-[2rem]">
                                    {formData.description || 'Short description summary...'}
                                </p>
                                <div className="flex items-center justify-between text-[11px] text-zinc-500 border-t border-zinc-900 pt-3">
                                    <span>⏱️ {formData.cookingTime || '--'} mins</span>
                                    <span>🔥 {formData.calories || '--'} kcal</span>
                                    <span>📦 {formData.servingSize || '--'}</span>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </form>
    );
}