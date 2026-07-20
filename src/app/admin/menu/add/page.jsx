'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import FoodForm from './FoodForm';
import { createFood } from '@/lib/food';
import { createCategory, updateCategory } from '@/lib/catagory';

export default function AddFoodPage() {
  const router = useRouter();

  const handleSave = async (newFood, selectedCategoryObj, isNewCategory) => {
    const loadingToast = toast.loading("Saving food item...");
    try {
      // ১. ফুড ডাটা অবজেক্ট তৈরি করা
      const foodItem = {
        ...newFood,
        price: parseFloat(newFood.price) || 0,
        discountPrice: newFood.discountPrice ? parseFloat(newFood.discountPrice) : null,
        calories: parseInt(newFood.calories) || 0,
        cookingTime: parseInt(newFood.cookingTime) || 0,
        rating: 4.9,
        createdAt: new Date().toISOString(),
        reviews: []
      };

      const foodResponse = await createFood(foodItem);

      if (foodResponse) {
        // ২. ক্যাটাগরি লজিক হ্যান্ডেল করা
        if (isNewCategory) {
          await createCategory({
            name: newFood.category,
            count: 1
          });
        } else if (selectedCategoryObj) {
          const updatedCount = (selectedCategoryObj.count || 0) + 1;
          await updateCategory(selectedCategoryObj._id, { count: updatedCount });
        }

        toast.success("Food item added and category updated successfully!", { id: loadingToast });
        router.push('/admin/menu');
      } else {
        throw new Error("Backend save failed");
      }
    } catch (error) {
      console.error("Error creating food or managing category:", error);
      toast.error("Failed to save food. Please try again.", { id: loadingToast });
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-4 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="border-b border-zinc-800 pb-5">
          <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-zinc-50 to-zinc-400 bg-clip-text text-transparent">
            Add New Food
          </h1>
          <p className="text-zinc-500 text-sm font-medium">
            Create a new menu item for your restaurant with automatic image uploading.
          </p>
        </div>

        <FoodForm mode="add" onSave={handleSave} />
      </div>
    </div>
  );
}