// lib/store.ts
import { create } from "zustand";
import type { FareResponse } from "./fareEngine";

interface AppState {
  pickup: string;
  drop: string;
  fareData: FareResponse | null;
  isLoading: boolean;
  hasSearched: boolean;
  selectedRideId: string | null;
  setPickup: (v: string) => void;
  setDrop: (v: string) => void;
  setFareData: (d: FareResponse) => void;
  setLoading: (v: boolean) => void;
  setHasSearched: (v: boolean) => void;
  setSelectedRide: (id: string) => void;
  reset: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  pickup: "",
  drop: "",
  fareData: null,
  isLoading: false,
  hasSearched: false,
  selectedRideId: null,
  setPickup: (v) => set({ pickup: v }),
  setDrop: (v) => set({ drop: v }),
  setFareData: (d) => set({ fareData: d }),
  setLoading: (v) => set({ isLoading: v }),
  setHasSearched: (v) => set({ hasSearched: v }),
  setSelectedRide: (id) => set({ selectedRideId: id }),
  reset: () =>
    set({
      fareData: null,
      hasSearched: false,
      isLoading: false,
      selectedRideId: null,
    }),
}));
