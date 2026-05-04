// components/RideCard.tsx
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Zap, ExternalLink, ChevronDown, AlertTriangle } from "lucide-react";
import type { RideOption, Tag } from "@/lib/fareEngine";
import { useAppStore } from "@/lib/store";

interface Props {
  ride: RideOption;
  rank: number;
}

const TAG_CONFIG: Record<Tag, { label: string; color: string }> = {
  cheapest: { label: "Cheapest", color: "bg-emerald-50 text-emerald-600" },
  fastest: { label: "Fastest", color: "bg-blue-50 text-blue-600" },
  best_value: { label: "Best Value", color: "bg-accent/10 text-accent" },
  premium: { label: "Premium", color: "bg-purple-50 text-purple-600" },
  eco: { label: "Eco", color: "bg-lime-50 text-lime-600" },
};

export function RideCard({ ride, rank }: Props) {
  const [expanded, setExpanded] = useState(false);
  const { selectedRideId, setSelectedRide } = useAppStore();
  const isSelected = selectedRideId === ride.id;

  function handleBook(e: React.MouseEvent) {
    e.stopPropagation();
    setSelectedRide(ride.id);
    window.open(ride.deepLink, "_blank", "noopener,noreferrer");
  }

  const hasSurge = ride.surge > 1.1;

  return (
    <motion.div
      layout
      onClick={() => setExpanded(!expanded)}
      className={`card cursor-pointer overflow-hidden transition-all duration-300 ${
        ride.isRecommended
          ? "border border-accent/15"
          : "border border-transparent hover:border-ink/5"
      } ${isSelected ? "ring-2 ring-accent/30" : ""}`}
    >
      <div className="p-4">
        <div className="flex items-center gap-3">
          {/* Provider logo */}
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center text-base font-black text-white shrink-0 shadow-sm"
            style={{ backgroundColor: ride.accentColor }}
          >
            {ride.logo}
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-bold text-ink">{ride.displayName}</span>
              {ride.tags
                .filter((t) => t !== "best_value" || !ride.isRecommended)
                .slice(0, 2)
                .map((tag) => (
                  <span
                    key={tag}
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${TAG_CONFIG[tag].color}`}
                  >
                    {TAG_CONFIG[tag].label}
                  </span>
                ))}
            </div>
            <div className="flex items-center gap-3 mt-1">
              <div className="flex items-center gap-1 text-ink/40">
                <Star size={11} className="fill-warn text-warn" />
                <span className="text-xs font-medium">{ride.rating}</span>
              </div>
              <div className="flex items-center gap-1 text-ink/40">
                <Zap size={11} />
                <span className="text-xs font-medium">{ride.eta} min away</span>
              </div>
              {hasSurge && (
                <div className="flex items-center gap-1 text-warn">
                  <AlertTriangle size={10} />
                  <span className="text-[10px] font-semibold">{ride.surge}× surge</span>
                </div>
              )}
            </div>
          </div>

          {/* Price + expand */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="text-right">
              <AnimatedPrice price={ride.price} />
              <div className="text-[10px] text-ink/30 font-medium">
                ₹{ride.priceMin}–{ride.priceMax}
              </div>
            </div>
            <motion.div
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: 0.2 }}
              className="text-ink/30"
            >
              <ChevronDown size={16} />
            </motion.div>
          </div>
        </div>

        {/* Score bar */}
        <div className="mt-3 flex items-center gap-2">
          <div className="flex-1 h-1 bg-paper-muted rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${ride.recommendationScore}%` }}
              transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full"
              style={{
                backgroundColor: ride.isRecommended ? "#00C37A" : ride.accentColor,
                opacity: 0.6,
              }}
            />
          </div>
          <span className="text-[10px] font-semibold text-ink/30">
            Score {ride.recommendationScore}
          </span>
        </div>
      </div>

      {/* Expanded details */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 border-t border-paper-muted pt-4">
              <div className="grid grid-cols-3 gap-3 mb-4">
                <StatBox label="Distance" value={`${ride.distance} km`} />
                <StatBox label="Surge" value={`${ride.surge}×`} warn={hasSurge} />
                <StatBox label="Score" value={`${ride.recommendationScore}/100`} />
              </div>

              <motion.button
                onClick={handleBook}
                whileTap={{ scale: 0.97 }}
                className="w-full py-3.5 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2 text-white transition-all"
                style={{ backgroundColor: ride.accentColor }}
              >
                Open in {ride.provider.charAt(0).toUpperCase() + ride.provider.slice(1)}
                <ExternalLink size={13} />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function StatBox({ label, value, warn }: { label: string; value: string; warn?: boolean }) {
  return (
    <div className="bg-paper rounded-xl px-3 py-2.5 text-center">
      <div className={`text-sm font-bold ${warn ? "text-warn" : "text-ink"}`}>{value}</div>
      <div className="text-[10px] text-ink/40 font-medium mt-0.5">{label}</div>
    </div>
  );
}

function AnimatedPrice({ price }: { price: number }) {
  return (
    <motion.div
      key={price}
      initial={{ opacity: 0.5, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="text-lg font-bold text-ink tabular-nums"
    >
      ₹{price}
    </motion.div>
  );
}
