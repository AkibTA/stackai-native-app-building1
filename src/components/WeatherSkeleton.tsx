import React from 'react';

export const WeatherSkeleton: React.FC = () => {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Current Weather Card Skeleton */}
      <div className="bg-slate-800/80 border border-slate-700/60 rounded-3xl p-8 space-y-6">
        <div className="flex justify-between items-center">
          <div className="h-8 bg-slate-700/70 rounded-xl w-48" />
          <div className="h-4 bg-slate-700/50 rounded-lg w-28" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="flex items-center gap-6">
            <div className="h-20 bg-slate-700/80 rounded-2xl w-36" />
            <div className="w-16 h-16 bg-slate-700/80 rounded-2xl" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="h-16 bg-slate-700/60 rounded-2xl" />
            <div className="h-16 bg-slate-700/60 rounded-2xl" />
            <div className="h-16 bg-slate-700/60 rounded-2xl" />
            <div className="h-16 bg-slate-700/60 rounded-2xl" />
          </div>
        </div>
      </div>

      {/* Recommendations Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="h-24 bg-slate-800/80 rounded-2xl border border-slate-700/60" />
        <div className="h-24 bg-slate-800/80 rounded-2xl border border-slate-700/60" />
        <div className="h-24 bg-slate-800/80 rounded-2xl border border-slate-700/60" />
      </div>

      {/* 7-Day Forecast Skeleton */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className="h-48 bg-slate-800/80 border border-slate-700/60 rounded-2xl" />
        ))}
      </div>
    </div>
  );
};
