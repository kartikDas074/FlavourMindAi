'use client';

import React, { use, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import FoodForm from '../../FoodForm';
import { getSingleFood, updateFood } from '@/lib/food';

export default function EditFoodPage({ params }) {
  const { id } = use(params);
  const router = useRouter();
  const [foodData, setFoodData] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(true);

  // Load food data from API on mount/id change
  useEffect(() => {
    async function fetchFood() {
      try {
        setLoading(true);
        const result = await getSingleFood(id);

        if (result && result.success && result.data) {
          setFoodData(result.data);
        } else {
          setErrorMsg(result?.message || 'Food item not found.');
        }
      } catch (err) {
        setErrorMsg(err.message || 'Failed to load food details.');
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      fetchFood();
    }
  }, [id]); // এখানে শুধু primitive string `id` রাখা হয়েছে, পুরো params অবজেক্ট নয়, যা লুপ হওয়া আটকাবে।

  // API এর মাধ্যমে ডাটা আপডেট করার হ্যান্ডলার
  const handleUpdate = async (updatedFood) => {
    try {
      const { _id, id: dummyId, __v, createdAt, updatedAt, ...restOfFoodData } = updatedFood;

      const payload = {
        ...restOfFoodData,
        price: parseFloat(updatedFood.price) || 0,
        discountPrice: updatedFood.discountPrice ? parseFloat(updatedFood.discountPrice) : null,
        calories: parseInt(updatedFood.calories) || 0,
        cookingTime: parseInt(updatedFood.cookingTime) || 0
      };

      const result = await updateFood(id, payload);

      if (result && result.success) {
        // ইনফিনিটি লুপের মূল হোতা router.refresh() এখান থেকে বাদ দেওয়া হয়েছে।
        // মেনু পেজে রিডাইরেক্ট করার পর যেন নতুন ডাটা সার্ভার থেকে আসে, তাই push করা হলো।
        router.push('/admin/menu');
      } else {
        alert(result?.message || 'Failed to update food item.');
      }
    } catch (err) {
      alert(err.message || 'Something went wrong while updating.');
    }
  };

  if (errorMsg) {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-100 p-8 flex flex-col items-center justify-center space-y-4">
        <h1 className="text-2xl font-bold text-red-400">Error</h1>
        <p className="text-zinc-400 text-sm">{errorMsg}</p>
        <button
          onClick={() => router.push('/admin/menu')}
          className="px-5 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-semibold rounded-lg text-xs"
        >
          Back to Menu
        </button>
      </div>
    );
  }

  if (loading || !foodData) {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-100 p-8 flex flex-col items-center justify-center space-y-4">
        <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-zinc-400 text-xs">Loading food data...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-4 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="border-b border-zinc-800 pb-5">
          <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-zinc-50 to-zinc-400 bg-clip-text text-transparent">
            Edit Food: {foodData.name}
          </h1>
          <p className="text-zinc-500 text-sm font-medium">
            Update menu item details for your restaurant.
          </p>
        </div>

        <FoodForm mode="edit" initialData={foodData} onSave={handleUpdate} />
      </div>
    </div>
  );
}

