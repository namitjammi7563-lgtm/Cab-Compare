// components/TripMeta.tsx
"use client";

import { motion } from "framer-motion";
import { MapPin, Navigation, Clock, Route } from "lucide-react";
import type { Meta } from "@/lib/fareEngine";

interface Props {
  meta: Meta;
  pickup: string;
  drop: string;
}

export function TripMeta({ meta, pickup, drop }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-4"
    >
      {/* Route */}
      <div className="flex items-center gap-3 mb-3">
        <div className="flex flex-col items-center gap-1">
          <div className="w-2.5 h-2.5 rounded-full bg-ink" />
          <div className="w-0.5 h-5 bg-paper-muted" />
          <div className="w-2.5 h-2.5 rounded-full border-2 border-accent bg-white" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-1.5 mb-2">
            <MapPin size={11} className="text-ink/30" />
            <span className="text-sm font-semibold text-ink truncate">{pickup}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Navigation size={11} className="text-accent" />
            <span className="text-sm font-semibold text-ink truncate">{drop}</span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="flex gap-3 pt-3 border-t border-paper-muted">
        <div className="flex items-center gap-1.5 text-ink/50">
          <Route size={13} />
          <span className="text-xs font-semibold">{meta.distance} km</span>
        </div>
        <div className="w-px bg-paper-muted" />
        <div className="flex items-center gap-1.5 text-ink/50">
          <Clock size={13} />
          <span className="text-xs font-semibold">~{meta.duration} min ride</span>
        </div>
        {meta.surgeActive && (
          <>
            <div className="w-px bg-paper-muted" />
            <div className="flex items-center gap-1.5 text-warn">
              <span className="text-xs font-semibold">⚡ Surge active</span>
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
}
