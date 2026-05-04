// components/ResultsPanel.tsx
"use client";

import { useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { BestRideBanner } from "./BestRideBanner";
import { PredictionCard } from "./PredictionCard";
import { RideCard } from "./RideCard";
import { TripMeta } from "./TripMeta";
import type { FareResponse } from "@/lib/fareEngine";

export function ResultsPanel() {
  const { fareData, pickup, drop, setFareData } = useAppStore();

  // Live price refresh every 15s
  const refresh = useCallback(async () => {
    try {
      const res = await fetch(
        `/api/fares?pickup=${encodeURIComponent(pickup)}&drop=${encodeURIComponent(drop)}`
      );
      const data: FareResponse = await res.json();
      setFareData(data);
    } catch {
      // silent fail
    }
  }, [pickup, drop, setFareData]);

  useEffect(() => {
    const interval = setInterval(refresh, 15000);
    return () => clearInterval(interval);
  }, [refresh]);

  if (!fareData) return null;

  const { rides, bestRide, prediction, meta } = fareData;

  return (
    <div className="space-y-4">
      <TripMeta meta={meta} pickup={pickup} drop={drop} />
      <PredictionCard prediction={prediction} />
      <BestRideBanner ride={bestRide} />

      <div>
        <div className="flex items-center justify-between mb-3 px-1">
          <h2 className="text-sm font-semibold text-ink/50 uppercase tracking-widest">
            All Options
          </h2>
          <span className="text-xs text-ink/30 font-medium">{rides.length} rides</span>
        </div>

        <div className="space-y-3">
          {rides.map((ride, i) => (
            <motion.div
              key={ride.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <RideCard ride={ride} rank={i + 1} />
            </motion.div>
          ))}
        </div>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-center text-xs text-ink/25 font-medium pt-2"
      >
        Prices refresh every 15 seconds · Estimates only
      </motion.p>
    </div>
  );
}
