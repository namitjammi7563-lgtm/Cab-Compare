// components/SearchPanel.tsx
"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { MapPin, Navigation, ArrowRight, RotateCcw } from "lucide-react";
import { useAppStore } from "@/lib/store";
import type { FareResponse } from "@/lib/fareEngine";

const POPULAR: Record<"pickup" | "drop", string[]> = {
  pickup: ["Koramangala", "Indiranagar", "HSR Layout", "Whitefield"],
  drop: ["Airport", "MG Road", "Electronic City", "Marathahalli"],
};

export function SearchPanel() {
  const { pickup, drop, setPickup, setDrop, setFareData, setLoading, setHasSearched, reset, isLoading } =
    useAppStore();
  const [activeField, setActiveField] = useState<"pickup" | "drop" | null>(null);
  const pickupRef = useRef<HTMLInputElement>(null);
  const dropRef = useRef<HTMLInputElement>(null);

  const canSearch = pickup.trim().length > 1 && drop.trim().length > 1;

  async function handleSearch() {
    if (!canSearch || isLoading) return;
    setLoading(true);
    setHasSearched(false);

    try {
      const res = await fetch("/api/fares", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pickup, drop }),
      });
      const data: FareResponse = await res.json();
      setFareData(data);
      setHasSearched(true);
    } catch {
      console.error("Failed to fetch fares");
    } finally {
      setLoading(false);
    }
  }

  function swapLocations() {
    const tmp = pickup;
    setPickup(drop);
    setDrop(tmp);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.5 }}
      className="w-full"
    >
      <div className="card p-4 relative overflow-hidden">
        {/* Decorative gradient */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />

        {/* Pickup */}
        <div className="relative">
          <label className="flex items-center gap-2 text-[10px] font-semibold text-ink/40 uppercase tracking-widest mb-2 pl-1">
            <div className="w-2 h-2 rounded-full bg-ink" />
            Pickup
          </label>
          <input
            ref={pickupRef}
            type="text"
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            onFocus={() => setActiveField("pickup")}
            onBlur={() => setTimeout(() => setActiveField(null), 150)}
            onKeyDown={(e) => e.key === "Enter" && dropRef.current?.focus()}
            placeholder="Where are you?"
            className="input-field text-base"
            autoComplete="off"
          />

          {/* Pickup suggestions */}
          {activeField === "pickup" && pickup === "" && (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute top-full left-0 right-0 mt-1 bg-white border-subtle rounded-2xl shadow-card-hover z-20 overflow-hidden"
            >
              {POPULAR.pickup.map((place) => (
                <button
                  key={place}
                  onMouseDown={() => {
                    setPickup(place);
                    dropRef.current?.focus();
                  }}
                  className="flex items-center gap-3 w-full px-4 py-3 text-sm font-medium text-ink hover:bg-paper transition-colors"
                >
                  <MapPin size={14} className="text-ink/30 shrink-0" />
                  {place}
                </button>
              ))}
            </motion.div>
          )}
        </div>

        {/* Divider + Swap */}
        <div className="flex items-center gap-3 my-3 pl-1">
          <div className="flex flex-col gap-1">
            <div className="w-0.5 h-1.5 bg-ink/15 rounded-full mx-auto" />
            <div className="w-0.5 h-1.5 bg-ink/15 rounded-full mx-auto" />
          </div>
          <div className="flex-1 h-px bg-paper-muted" />
          <button
            onClick={swapLocations}
            className="w-8 h-8 rounded-xl border-subtle bg-paper flex items-center justify-center text-ink/40 hover:text-ink hover:bg-paper-muted transition-all active:scale-90"
          >
            <RotateCcw size={13} />
          </button>
        </div>

        {/* Drop */}
        <div className="relative">
          <label className="flex items-center gap-2 text-[10px] font-semibold text-ink/40 uppercase tracking-widest mb-2 pl-1">
            <div className="w-2 h-2 rounded-full border-2 border-accent" />
            Drop
          </label>
          <input
            ref={dropRef}
            type="text"
            value={drop}
            onChange={(e) => setDrop(e.target.value)}
            onFocus={() => setActiveField("drop")}
            onBlur={() => setTimeout(() => setActiveField(null), 150)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="Where to?"
            className="input-field text-base"
            autoComplete="off"
          />

          {/* Drop suggestions */}
          {activeField === "drop" && drop === "" && (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute top-full left-0 right-0 mt-1 bg-white border-subtle rounded-2xl shadow-card-hover z-20 overflow-hidden"
            >
              {POPULAR.drop.map((place) => (
                <button
                  key={place}
                  onMouseDown={() => {
                    setDrop(place);
                    setTimeout(handleSearch, 100);
                  }}
                  className="flex items-center gap-3 w-full px-4 py-3 text-sm font-medium text-ink hover:bg-paper transition-colors"
                >
                  <Navigation size={14} className="text-accent shrink-0" />
                  {place}
                </button>
              ))}
            </motion.div>
          )}
        </div>

        {/* Search Button */}
        <motion.button
          onClick={handleSearch}
          disabled={!canSearch || isLoading}
          whileTap={{ scale: 0.97 }}
          className={`w-full mt-4 py-4 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300 ${
            canSearch && !isLoading
              ? "gradient-accent text-white shadow-sm hover:shadow-md"
              : "bg-paper-muted text-ink/30 cursor-not-allowed"
          }`}
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Comparing fares...
            </>
          ) : (
            <>
              Compare Fares
              <ArrowRight size={16} />
            </>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
}
