import React from 'react';

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] w-full space-y-6 bg-zinc-50 dark:bg-zinc-950 font-sans">
      <div className="relative flex items-center justify-center">
        {/* Outer glowing pulsing ring */}
        <div className="absolute w-16 h-16 rounded-full border-4 border-amber-500/20 animate-ping"></div>
        {/* Inner spinning loader */}
        <div className="w-12 h-12 rounded-full border-4 border-amber-500 border-t-transparent animate-spin"></div>
      </div>
      <div className="text-center space-y-2">
        <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200">FlavorMind AI</h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 animate-pulse">Loading delicious experiences...</p>
      </div>
    </div>
  );
}
