import React from 'react'

export default function SkeletonCard() {
  return (
    <div className="w-80 h-80 p-4 rounded-lg shadow shadow-black/10 bg-(--color-accent) animate-pulse">
      
      <div className="h-48 w-full bg-gray-300 rounded-md"></div>
      
      <div className="h-5 bg-gray-300 rounded mt-4 w-3/4"></div>
      <div className="h-5 bg-gray-300 rounded mt-2 w-3/4"></div>
    </div>

  );
}
