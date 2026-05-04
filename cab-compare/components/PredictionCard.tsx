// components/PredictionCard.tsx
"use client";

import { motion } from "framer-motion";
import { Clock, Zap, TrendingDown, TrendingUp } from "lucide-react";
import type { Prediction } from "@/lib/fareEngine";

interface Props {
  prediction: Prediction;
}

export function PredictionCard({ prediction }: Props) {
  const isBookNow = prediction.suggestion === "book_now";
  const pct = prediction.confidence;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1, duration: 0.4 }}
      className={`card p-4 border ${
        isBookNow
          ? "border-accent/20 bg-accent/5"
          : "border-warn/20 bg-warn/5"
      }`}
    >
      <div className="flex items-start gap-4">
        <div
          className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
            isBookNow ? "bg-accent/15 text-accent" : "bg-warn/15 text-warn"
          }`}
        >
          {isBookNow ? <Zap size={20} /> : <Clock size={20} />}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <h3
              className={`text-base font-bold ${
                isBookNow ? "text-accent" : "text-warn"
              }`}
            >
              {isBookNow ? "Book Now" : "Consider Waiting"}
            </h3>
            <ConfidenceBadge confidence={pct} isBookNow={isBookNow} />
          </div>

          <p className="text-sm text-ink/60 leading-relaxed font-medium">
            {prediction.reason}
          </p>

          {!isBookNow && prediction.waitSavings && (
            <div className="flex items-center gap-2 mt-3 bg-warn/10 rounded-xl px-3 py-2">
              <TrendingDown size={14} className="text-warn shrink-0" />
              <span className="text-xs font-semibold text-warn">
                Potential savings: ₹{prediction.waitSavings} in ~{prediction.waitTime} min
              </span>
            </div>
          )}

          {isBookNow && (
            <div className="flex items-center gap-2 mt-3 bg-accent/10 rounded-xl px-3 py-2">
              <TrendingUp size={14} className="text-accent shrink-0" />
              <span className="text-xs font-semibold text-accent">
                Prices stable · No surge detected
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Confidence bar */}
      <div className="mt-4">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[10px] font-semibold text-ink/30 uppercase tracking-widest">
            Confidence
          </span>
          <span className="text-[10px] font-bold text-ink/50">{pct}%</span>
        </div>
        <div className="h-1.5 bg-paper-muted rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className={`h-full rounded-full ${
              isBookNow ? "bg-accent" : "bg-warn"
            }`}
          />
        </div>
      </div>
    </motion.div>
  );
}

function ConfidenceBadge({
  confidence,
  isBookNow,
}: {
  confidence: number;
  isBookNow: boolean;
}) {
  const level = confidence >= 80 ? "High" : confidence >= 60 ? "Medium" : "Low";
  return (
    <span
      className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide shrink-0 ${
        isBookNow ? "bg-accent/15 text-accent" : "bg-warn/15 text-warn"
      }`}
    >
      {level}
    </span>
  );
}
