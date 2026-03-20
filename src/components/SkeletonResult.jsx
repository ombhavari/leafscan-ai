import React from 'react';

export default function SkeletonResult() {
  return (
    <div className="glass-panel p-6 border-t-4 border-t-gray-300 shadow-xl bg-white/80 animate-pulse mt-6">
      <div className="flex items-start justify-between mb-5">
        <div>
          <div className="h-8 bg-gray-300 rounded w-48 mb-2"></div>
          <div className="h-6 bg-gray-200 rounded-full w-32 mt-2"></div>
        </div>
      </div>

      <div className="mb-6 bg-white/50 p-4 rounded-xl shadow-sm border border-gray-100">
        <div className="h-4 bg-gray-300 rounded w-32 mb-4"></div>
        <div className="space-y-3">
          <div className="h-3 bg-gray-200 rounded w-full"></div>
          <div className="h-3 bg-gray-200 rounded w-full"></div>
          <div className="h-3 bg-gray-200 rounded w-3/4"></div>
        </div>
      </div>

      <div>
        <div className="h-4 bg-gray-300 rounded w-32 mb-4 ml-1"></div>
        <ul className="space-y-4">
          {[1, 2, 3].map((idx) => (
            <li key={idx} className="flex gap-3 items-start">
              <div className="bg-gray-300 w-6 h-6 rounded-full flex-shrink-0"></div>
              <div className="flex-1 space-y-2 mt-1">
                 <div className="h-3 bg-gray-200 rounded w-full"></div>
                 {idx !== 3 && <div className="h-3 bg-gray-200 rounded w-4/5"></div>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
