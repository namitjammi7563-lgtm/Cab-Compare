// app/page.tsx
"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Header } from "@/components/Header";
import { SearchPanel } from "@/components/SearchPanel";
import { ResultsPanel } from "@/components/ResultsPanel";
import { SkeletonPanel } from "@/components/SkeletonPanel";
import { useAppStore } from "@/lib/store";

export default function Home() {
  const { isLoading, hasSearched, fareData } = useAppStore();

  return (
    <main className="min-h-screen bg-paper flex flex-col">
      {/* Subtle background texture */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230A0A0A' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <Header />

      <div className="flex-1 flex flex-col items-center px-4 pb-16 pt-6 max-w-2xl mx-auto w-full">
        <SearchPanel />

        <AnimatePresence mode="wait">
          {isLoading && (
            <motion.div
              key="skeleton"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="w-full mt-6"
            >
              <SkeletonPanel />
            </motion.div>
          )}

          {!isLoading && hasSearched && fareData && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="w-full mt-6"
            >
              <ResultsPanel />
            </motion.div>
          )}
        </AnimatePresence>

        {!isLoading && !hasSearched && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-16 text-center"
          >
            <p className="text-ink/30 text-sm font-medium">
              Compare fares across Uber, Ola & Rapido
            </p>
            <div className="flex items-center justify-center gap-6 mt-6">
              {["Uber", "Ola", "Rapido"].map((name, i) => (
                <motion.div
                  key={name}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + i * 0.1 }}
                  className="flex flex-col items-center gap-2"
                >
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center text-sm font-bold shadow-card border-subtle"
                    style={{
                      backgroundColor:
                        name === "Uber" ? "#000" : name === "Ola" ? "#16A34A" : "#F97316",
                      color: "white",
                    }}
                  >
                    {name[0]}
                  </div>
                  <span className="text-xs text-ink/40 font-medium">{name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      <footer className="text-center py-6 text-xs text-ink/25 font-medium">
        Prices are estimated. Actual fares may vary.
      </footer>
    </main>
  );
}
