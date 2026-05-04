// components/Header.tsx
"use client";
import { motion } from "framer-motion";

export function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full px-6 py-5 flex items-center justify-between max-w-2xl mx-auto"
    >
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 gradient-accent rounded-xl flex items-center justify-center shadow-sm">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M3 8C3 5.24 5.24 3 8 3s5 2.24 5 5-2.24 5-5 5-5-2.24-5-5z"
              stroke="white"
              strokeWidth="1.5"
            />
            <path d="M8 6v2l1.5 1.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
        <div>
          <h1 className="text-sm font-bold text-ink tracking-tight leading-none">
            Cab Compare
          </h1>
          <p className="text-[10px] text-ink/40 font-medium mt-0.5">Smart Fare Insights</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1.5 bg-accent/10 text-accent px-3 py-1.5 rounded-full">
          <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span className="text-[11px] font-semibold">Live</span>
        </div>
      </div>
    </motion.header>
  );
}
