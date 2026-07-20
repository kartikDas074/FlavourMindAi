'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { getFoods, deleteFood } from '@/lib/food'; // তোমার পাথ অনুযায়ী ইমপোর্ট করা হলো
import { FOOD_CATEGORIES } from '../../../data/foods';

export default function AdminMenuPage() {
  const [foodsList, setFoodsList] = useState([]);

  // Pagination details from backend
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  // Filter & Search & Sort states
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('all');
  const [specialsOnly, setSpecialsOnly] = useState(false);
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [sortBySelect, setSortBySelect] = useState('createdAt-desc');
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);

  // Interaction states
  const [isLoading, setIsLoading] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  // Fetch data function from API
  const fetchMenuData = useCallback(async () => {
    setIsLoading(true);
    try {
      // Sort string-টি ভেঙে sortBy এবং order বের করা হচ্ছে
      const [sortBy, order] = sortBySelect.split('-');

      const response = await getFoods({
        page: currentPage,
        limit: rowsPerPage,
        search: searchQuery,
        category: categoryFilter === 'All' ? '' : categoryFilter,
        status: statusFilter === 'all' ? '' : statusFilter,
        featured: featuredOnly ? 'true' : '',
        todaySpecial: specialsOnly ? 'true' : '',
        sortBy: sortBy || 'createdAt',
        order: order || 'desc'
      });

      if (response && response.success) {
        setFoodsList(response.data || []);
        setTotalItems(response.pagination.total || 0);
        setTotalPages(response.pagination.totalPages || 1);
      }
    } catch (error) {
      console.error("Failed to fetch menu items:", error);
    } finally {
      setIsLoading(false);
    }
  }, [currentPage, rowsPerPage, searchQuery, categoryFilter, statusFilter, featuredOnly, specialsOnly, sortBySelect]);

  // Trigger fetch when any filter changes
  useEffect(() => {
    fetchMenuData();
  }, [fetchMenuData]);

  // Handle manual refresh
  const handleRefresh = () => {
    fetchMenuData();
  };

  // Handle Delete Operation using _id
  const handleDeleteItem = async () => {
    if (deleteConfirmId) {
      try {
        setIsLoading(true);
        // ব্যাকএন্ড ডিলিট API কল
        await deleteFood(deleteConfirmId);
        setDeleteConfirmId(null);

        // যদি কারেন্ট পেজের শেষ আইটেম ডিলিট হয়, তবে আগের পেজে ব্যাক করবে
        if (foodsList.length === 1 && currentPage > 1) {
          setCurrentPage(prev => prev - 1);
        } else {
          fetchMenuData(); // ডেটা রিফ্রেশ
        }
      } catch (error) {
        console.error("Error deleting food item:", error);
        setIsLoading(false);
      }
    }
  };

  // Reset page parameter to 1 whenever filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, categoryFilter, statusFilter, specialsOnly, featuredOnly, sortBySelect, rowsPerPage]);

  const startIndex = (currentPage - 1) * rowsPerPage;

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-4 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* PAGE HEADER */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-5">
          <div className="space-y-1">
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-zinc-50 to-zinc-400 bg-clip-text text-transparent">
              Manage Restaurant Menu
            </h1>
            <p className="text-zinc-500 text-sm font-medium">
              Manage all food items served by your restaurant using Live Database.
            </p>
          </div>
          <Link
            href="/admin/menu/add"
            className="inline-flex items-center justify-center space-x-2 px-5 py-2.5 bg-amber-500 hover:bg-amber-600 active:scale-95 text-zinc-950 font-bold rounded-lg text-sm transition-all shadow-lg shadow-amber-500/10"
          >
            <span>+</span>
            <span>Add Food</span>
          </Link>
        </div>

        {/* TOP TOOLBAR */}
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 shadow-xl space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

            {/* Search Input */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-zinc-500">🔍</span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search food by name..."
                className="w-full bg-zinc-950/80 border border-zinc-800 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/20 text-zinc-200 transition-colors placeholder-zinc-600"
              />
            </div>

            {/* Category Select */}
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="bg-zinc-950/80 border border-zinc-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-500 text-zinc-300 transition-colors"
            >
              <option value="All">All Categories</option>
              {FOOD_CATEGORIES.filter(cat => cat !== 'All').map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>

            {/* Availability Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-zinc-950/80 border border-zinc-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-500 text-zinc-300 transition-colors"
            >
              <option value="all">All Statuses</option>
              <option value="available">Available</option>
              <option value="unavailable">Unavailable</option>
            </select>

            {/* Sort Dropdown */}
            <select
              value={sortBySelect}
              onChange={(e) => setSortBySelect(e.target.value)}
              className="bg-zinc-950/80 border border-zinc-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-500 text-zinc-300 transition-colors"
            >
              <option value="createdAt-desc">Newest First</option>
              <option value="name-asc">Name A-Z</option>
              <option value="name-desc">Name Z-A</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating-desc">Highest Rated</option>
            </select>
          </div>

          {/* Secondary toolbar row */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-zinc-800/40">
            <div className="flex flex-wrap gap-5 items-center">

              {/* Special checkbox */}
              <label className="flex items-center space-x-2 cursor-pointer text-xs font-semibold text-zinc-400 select-none">
                <input
                  type="checkbox"
                  checked={specialsOnly}
                  onChange={(e) => setSpecialsOnly(e.target.checked)}
                  className="w-4 h-4 text-amber-500 bg-zinc-950 border-zinc-800 rounded focus:ring-amber-500 focus:ring-offset-zinc-900"
                />
                <span>TODAY'S SPECIAL ONLY</span>
              </label>

              {/* Featured checkbox */}
              <label className="flex items-center space-x-2 cursor-pointer text-xs font-semibold text-zinc-400 select-none">
                <input
                  type="checkbox"
                  checked={featuredOnly}
                  onChange={(e) => setFeaturedOnly(e.target.checked)}
                  className="w-4 h-4 text-amber-500 bg-zinc-950 border-zinc-800 rounded focus:ring-amber-500 focus:ring-offset-zinc-900"
                />
                <span>FEATURED FOODS</span>
              </label>
            </div>

            <div className="flex items-center space-x-4">
              {/* Rows dropdown */}
              <div className="flex items-center space-x-2 text-xs text-zinc-500 font-medium">
                <span>Rows:</span>
                <select
                  value={rowsPerPage}
                  onChange={(e) => setRowsPerPage(Number(e.target.value))}
                  className="bg-zinc-950 border border-zinc-850 rounded px-2 py-1 text-zinc-400 focus:outline-none"
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                </select>
              </div>

              {/* Refresh button */}
              <button
                onClick={handleRefresh}
                title="Refresh Menu Data"
                className="p-2 rounded-lg bg-zinc-950 border border-zinc-850 text-zinc-400 hover:text-zinc-200 transition-colors"
              >
                🔄
              </button>
            </div>
          </div>
        </div>

        {/* LOADING STATE / SKELETON UI */}
        {isLoading ? (
          <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-4 shadow-xl space-y-4">
            <div className="animate-pulse space-y-4">
              <div className="h-10 bg-zinc-850 rounded-lg w-full"></div>
              <div className="space-y-2">
                {[...Array(5)].map((_, idx) => (
                  <div key={idx} className="h-16 bg-zinc-850/60 rounded-xl w-full"></div>
                ))}
              </div>
            </div>
          </div>
        ) : foodsList.length === 0 ? (

          /* EMPTY STATE */
          <div className="bg-zinc-900/20 border border-zinc-800 rounded-2xl p-12 text-center shadow-xl space-y-6 max-w-2xl mx-auto mt-6">
            <div className="w-16 h-16 mx-auto rounded-full bg-zinc-900 flex items-center justify-center text-3xl">
              🍽️
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-zinc-200">No Food Items Found</h3>
              <p className="text-sm text-zinc-500 max-w-sm mx-auto">
                No menu items match your active filters or search terms. Try modifying your criteria.
              </p>
            </div>
            <button
              onClick={() => {
                setSearchQuery('');
                setCategoryFilter('All');
                setStatusFilter('all');
                setSpecialsOnly(false);
                setFeaturedOnly(false);
              }}
              className="px-5 py-2.5 bg-zinc-800 hover:bg-zinc-700 active:scale-95 text-zinc-200 font-semibold rounded-lg text-xs border border-zinc-750 transition-all"
            >
              Clear All Filters
            </button>
          </div>
        ) : (

          /* MENU TABLE */
          <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-zinc-950/80 text-zinc-400 border-b border-zinc-850 text-xs font-semibold uppercase tracking-wider">
                    <th className="px-6 py-4">Food</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Price</th>
                    <th className="px-6 py-4">Rating</th>
                    <th className="px-6 py-4">Details</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-center">Special</th>
                    <th className="px-6 py-4 text-center">Featured</th>
                    <th className="px-6 py-4">Created Date</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-850/40 text-sm">
                  {foodsList.map((food) => (
                    <tr
                      key={food._id}
                      className="hover:bg-zinc-900/40 transition-colors group"
                    >
                      {/* Image & Name */}
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={food.image}
                            alt={food.name}
                            className="w-12 h-12 object-cover rounded-lg border border-zinc-800"
                            onError={(e) => {
                              e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80';
                            }}
                          />
                          <div>
                            <div className="font-bold text-zinc-200 group-hover:text-amber-400 transition-colors">{food.name}</div>
                            <div className="text-zinc-500 text-xs line-clamp-1">{food.description}</div>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="px-6 py-4 text-zinc-300">
                        <span className="bg-zinc-950 px-2.5 py-1 border border-zinc-850 rounded-full text-xs">
                          {food.category}
                        </span>
                      </td>

                      {/* Price */}
                      <td className="px-6 py-4 font-semibold text-zinc-200">
                        {food.discountPrice ? (
                          <div className="flex flex-col">
                            <span className="text-zinc-500 line-through text-xs">${food.price.toFixed(2)}</span>
                            <span className="text-amber-400 font-bold">${food.discountPrice.toFixed(2)}</span>
                          </div>
                        ) : (
                          <span>${food.price.toFixed(2)}</span>
                        )}
                      </td>

                      {/* Rating */}
                      <td className="px-6 py-4">
                        <span className="flex items-center space-x-1 text-amber-500 font-medium">
                          <span>★</span>
                          <span>{food.rating ? food.rating.toFixed(1) : '0.0'}</span>
                        </span>
                      </td>

                      {/* Details */}
                      <td className="px-6 py-4 text-zinc-400 text-xs space-y-0.5">
                        <div>⏱️ {food.cookingTime} mins</div>
                        <div>🔥 {food.calories} kcal</div>
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${food.status === 'available'
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                            : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                          }`}>
                          {food.status === 'available' ? 'Available' : 'Unavailable'}
                        </span>
                      </td>

                      {/* Specials */}
                      <td className="px-6 py-4 text-center">
                        <span className={food.todaySpecial ? "text-amber-500 text-lg font-bold" : "text-zinc-700"}>
                          {food.todaySpecial ? "✓" : "—"}
                        </span>
                      </td>

                      {/* Featured */}
                      <td className="px-6 py-4 text-center">
                        <span className={food.featured ? "text-amber-500 text-lg font-bold" : "text-zinc-700"}>
                          {food.featured ? "✓" : "—"}
                        </span>
                      </td>

                      {/* Created Date */}
                      <td className="px-6 py-4 text-zinc-500 text-xs">
                        {new Date(food.createdAt).toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </td>

                      {/* Action buttons with _id mapping */}
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <Link
                            href={`/admin/menu/${food._id}`}
                            className="p-1.5 rounded bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-zinc-200 transition-colors"
                            title="View Details"
                          >
                            👁️
                          </Link>
                          <Link
                            href={`/admin/menu/edit/${food._id}`}
                            className="p-1.5 rounded bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-amber-500 transition-colors"
                            title="Edit Item"
                          >
                            ✏️
                          </Link>
                          <button
                            onClick={() => setDeleteConfirmId(food._id)}
                            className="p-1.5 rounded bg-zinc-950 border border-zinc-800 text-zinc-500 hover:text-red-400 transition-colors"
                            title="Delete Item"
                          >
                            🗑️
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* PAGINATION UI */}
            <div className="bg-zinc-950/80 px-6 py-4 flex items-center justify-between border-t border-zinc-850">
              <span className="text-xs text-zinc-500">
                Showing {startIndex + 1} to {Math.min(startIndex + rowsPerPage, totalItems)} of {totalItems} items
              </span>
              <div className="flex items-center space-x-2">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  className="px-3 py-1 bg-zinc-900 hover:bg-zinc-850 text-zinc-400 hover:text-zinc-200 text-xs font-semibold rounded border border-zinc-800 disabled:opacity-40 disabled:hover:bg-zinc-900 disabled:hover:text-zinc-400 disabled:cursor-not-allowed transition-colors"
                >
                  Previous
                </button>
                {[...Array(totalPages)].map((_, pageIdx) => (
                  <button
                    key={pageIdx}
                    onClick={() => setCurrentPage(pageIdx + 1)}
                    className={`px-2.5 py-1 text-xs font-semibold rounded border transition-colors ${currentPage === pageIdx + 1
                        ? 'bg-amber-500 text-zinc-950 border-amber-500 font-bold'
                        : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:bg-zinc-850 hover:text-zinc-200'
                      }`}
                  >
                    {pageIdx + 1}
                  </button>
                ))}
                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  className="px-3 py-1 bg-zinc-900 hover:bg-zinc-850 text-zinc-400 hover:text-zinc-200 text-xs font-semibold rounded border border-zinc-800 disabled:opacity-40 disabled:hover:bg-zinc-900 disabled:hover:text-zinc-400 disabled:cursor-not-allowed transition-colors"
                >
                  Next
                </button>
              </div>
            </div>

          </div>
        )}

        {/* DELETE CONFIRMATION DIALOG */}
        {deleteConfirmId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 max-w-sm w-full shadow-2xl space-y-6">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 mx-auto rounded-full bg-red-500/10 text-red-500 flex items-center justify-center text-xl font-bold">
                  ⚠️
                </div>
                <h4 className="text-lg font-bold text-zinc-200">Delete Menu Item?</h4>
                <p className="text-xs text-zinc-500 leading-relaxed">
                  Are you sure you want to delete this food item from the database? This action is permanent.
                </p>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={() => setDeleteConfirmId(null)}
                  className="flex-1 px-4 py-2 border border-zinc-800 hover:border-zinc-700 bg-zinc-950/40 text-zinc-400 rounded-lg text-xs font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeleteItem}
                  className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-semibold transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}