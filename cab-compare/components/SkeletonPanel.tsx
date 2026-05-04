// components/SkeletonPanel.tsx
"use client";

import { motion } from "framer-motion";

function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={`shimmer-bg rounded-xl ${className}`}
    />
  );
}

export function SkeletonPanel() {
  return (
    <div className="space-y-4">
      {/* Trip meta skeleton */}
      <div className="card p-4 space-y-3">
        <div className="flex items-center gap-3">
          <Skeleton className="w-5 h-12" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </div>
        <div className="flex gap-4 pt-2 border-t border-paper-muted">
          <Skeleton className="h-3 w-16" />
          <Skeleton className="h-3 w-20" />
        </div>
      </div>

      {/* Prediction skeleton */}
      <div className="card p-4">
        <div className="flex gap-4">
          <Skeleton className="w-11 h-11 rounded-2xl shrink-0" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-4/5" />
          </div>
        </div>
        <div className="mt-4 space-y-1.5">
          <Skeleton className="h-1.5 w-full" />
        </div>
      </div>

      {/* Best ride skeleton */}
      <div className="rounded-3xl bg-ink/5 p-6 space-y-4">
        <div className="flex justify-between">
          <div className="space-y-2">
            <Skeleton className="h-5 w-24" />
            <Skeleton className="h-8 w-40" />
          </div>
          <Skeleton className="w-14 h-14 rounded-2xl" />
        </div>
        <div className="flex gap-4">
          <Skeleton className="h-10 w-20" />
          <Skeleton className="h-10 w-16" />
          <Skeleton className="h-10 w-14" />
        </div>
        <Skeleton className="h-16 w-full rounded-2xl" />
        <Skeleton className="h-12 w-full rounded-2xl" />
      </div>

      {/* Ride cards skeleton */}
      <div className="space-y-3">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: i * 0.08 }}
            className="card p-4"
          >
            <div className="flex items-center gap-3">
              <Skeleton className="w-12 h-12 rounded-2xl" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-24" />
              </div>
              <div className="space-y-1.5 text-right">
                <Skeleton className="h-5 w-14" />
                <Skeleton className="h-2.5 w-18" />
              </div>
            </div>
            <Skeleton className="h-1 w-full mt-3" />
          </motion.div>
        ))}
      </div>

      {/* Loading text */}
      <motion.p
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="text-center text-xs text-ink/30 font-medium pt-2"
      >
        Fetching live fares from all providers...
      </motion.p>
    </div>
  );
}
