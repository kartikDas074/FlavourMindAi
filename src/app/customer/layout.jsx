import React from 'react';

export default function CustomerLayout({ children }) {
  return (
    <div className="flex-1 w-full bg-zinc-50 dark:bg-zinc-950 min-h-screen">
      {children}
    </div>
  );
}
