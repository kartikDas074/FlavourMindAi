import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] w-full px-4 text-center space-y-6 bg-zinc-50 dark:bg-zinc-950 font-sans">
      <div className="text-9xl font-extrabold text-amber-500/20 tracking-widest">
        404
      </div>
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Page Not Found
        </h1>
        <p className="max-w-md text-zinc-500 dark:text-zinc-400 text-sm">
          We couldn't find the page you're looking for. It might have been devoured or moved to another kitchen.
        </p>
      </div>
      <Link
        href="/"
        className="px-6 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-medium shadow-sm transition-colors text-sm"
      >
        Go back home
      </Link>
    </div>
  );
}
