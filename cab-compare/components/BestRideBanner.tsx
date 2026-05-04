// components/BestRideBanner.tsx
"use client";

import { motion } from "framer-motion";
import { ExternalLink, Star, Zap, Trophy } from "lucide-react";
import type { RideOption } from "@/lib/fareEngine";
import { useAppStore } from "@/lib/store";

interface Props {
  ride: RideOption;
}

const WHY_MAP: Record<string, string> = {
  "uber-economy": "UberGo offers the best price-to-speed ratio right now with minimal wait.",
  "uber-premium": "Uber Premier gives you comfort and reliability at this distance.",
  "ola-economy": "Ola Mini is the most cost-effective option with solid availability.",
  "ola-premium": "Ola Prime balances speed and comfort at a competitive rate.",
  "rapido-bike": "Rapido Bike gets you there fastest with no traffic delays.",
  "rapido-economy": "Rapido Auto is the most affordable door-to-door option.",
};

const TAG_LABELS: Record<string, string> = {
  cheapest: "Cheapest",
  fastest: "Fastest",
  best_value: "Best Value",
  premium: "Premium",
  eco: "Eco Pick",
};

export function BestRideBanner({ ride }: Props) {
  const { setSelectedRide } = useAppStore();

  const why =
    WHY_MAP[ride.id] ??
    `${ride.displayName} scores highest across price, ETA, and ratings right now.`;

  function handleBook() {
    setSelectedRide(ride.id);
    window.open(ride.deepLink, "_blank", "noopener,noreferrer");
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="relative rounded-3xl overflow-hidden"
      style={{ boxShadow: "0 0 0 2px rgba(0, 195, 122, 0.25), 0 16px 48px rgba(0, 195, 122, 0.15)" }}
    >
      {/* Background */}
      <div className="absolute inset-0 bg-ink" />
      <div
        className="absolute inset-0 opacity-10"
        style={{
          background: `radial-gradient(circle at 80% 20%, ${ride.accentColor}, transparent 60%)`,
        }}
      />
      <div className="absolute top-0 right-0 w-48 h-48 bg-accent/5 rounded-full -translate-y-1/2 translate-x-1/2" />

      <div className="relative p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="flex items-center gap-1.5 bg-accent/20 text-accent px-2.5 py-1 rounded-full">
                <Trophy size={11} />
                <span className="text-[11px] font-bold uppercase tracking-wide">Best Pick</span>
              </div>
            </div>
            <h2 className="text-2xl font-bold text-white leading-tight">
              {ride.displayName}
            </h2>
            <p className="text-white/50 text-sm font-medium mt-0.5 capitalize">{ride.provider}</p>
          </div>

          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-black shadow-lg"
            style={{ backgroundColor: ride.accentColor }}
          >
            {ride.logo}
          </div>
        </div>

        {/* Stats */}
        <div className="flex gap-4 mb-5">
          <div>
            <div className="text-4xl font-bold text-white font-display">
              ₹{ride.price}
            </div>
            <div className="text-xs text-white/40 font-medium mt-0.5">
              ₹{ride.priceMin}–₹{ride.priceMax} range
            </div>
          </div>

          <div className="w-px bg-white/10" />

          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-1.5 text-white/80">
              <Zap size={14} className="text-accent" />
              <span className="text-lg font-bold">{ride.eta} min</span>
            </div>
            <div className="text-xs text-white/40 font-medium">ETA</div>
          </div>

          <div className="w-px bg-white/10" />

          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-1 text-white/80">
              <Star size={12} className="text-warn fill-warn" />
              <span className="text-lg font-bold">{ride.rating}</span>
            </div>
            <div className="text-xs text-white/40 font-medium">Rating</div>
          </div>
        </div>

        {/* Tags */}
        {ride.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-5">
            {ride.tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-semibold px-2.5 py-1 rounded-full border border-white/10 text-white/60 uppercase tracking-wide"
              >
                {TAG_LABELS[tag] ?? tag}
              </span>
            ))}
            {ride.surge > 1.1 && (
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-warn/20 text-warn uppercase tracking-wide">
                {ride.surge}× Surge
              </span>
            )}
          </div>
        )}

        {/* Why card */}
        <div className="bg-white/5 border border-white/8 rounded-2xl p-4 mb-5">
          <p className="text-[11px] font-semibold text-white/40 uppercase tracking-widest mb-1.5">
            Why this is best
          </p>
          <p className="text-sm text-white/70 leading-relaxed font-medium">{why}</p>
        </div>

        {/* CTA */}
        <motion.button
          onClick={handleBook}
          whileTap={{ scale: 0.97 }}
          className="w-full py-4 gradient-accent rounded-2xl font-bold text-white flex items-center justify-center gap-2 text-sm shadow-lg hover:shadow-xl transition-shadow"
        >
          Book {ride.displayName}
          <ExternalLink size={14} />
        </motion.button>
      </div>
    </motion.div>
  );
}
