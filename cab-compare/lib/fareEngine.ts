// lib/fareEngine.ts

export type Provider = "uber" | "ola" | "rapido";
export type RideType = "economy" | "premium" | "bike";

export interface RideOption {
  id: string;
  provider: Provider;
  rideType: RideType;
  displayName: string;
  price: number;
  priceMin: number;
  priceMax: number;
  eta: number; // minutes
  rating: number;
  surge: number;
  distance: number;
  logo: string;
  color: string;
  accentColor: string;
  tags: Tag[];
  isRecommended: boolean;
  recommendationScore: number;
  deepLink: string;
}

export type Tag = "cheapest" | "fastest" | "best_value" | "premium" | "eco";

export interface FareRequest {
  pickup: string;
  drop: string;
  distance?: number; // km (simulated if not provided)
}

export interface FareResponse {
  rides: RideOption[];
  bestRide: RideOption;
  prediction: Prediction;
  meta: Meta;
}

export interface Prediction {
  suggestion: "book_now" | "wait";
  confidence: number; // 0-100
  reason: string;
  waitSavings?: number; // ₹ savings if wait
  waitTime?: number; // minutes to wait
}

export interface Meta {
  distance: number;
  duration: number; // estimated travel minutes
  timestamp: number;
  surgeActive: boolean;
}

// Provider configs
const PROVIDERS = {
  uber: {
    base: 50,
    ratePerKm: 12,
    logo: "U",
    color: "#000000",
    accentColor: "#276EF1",
    rides: [
      { type: "economy" as RideType, name: "UberGo", multiplier: 1, etaBase: 4 },
      { type: "premium" as RideType, name: "Uber Premier", multiplier: 1.6, etaBase: 6 },
    ],
  },
  ola: {
    base: 40,
    ratePerKm: 11,
    logo: "O",
    color: "#16A34A",
    accentColor: "#16A34A",
    rides: [
      { type: "economy" as RideType, name: "Ola Mini", multiplier: 1, etaBase: 5 },
      { type: "premium" as RideType, name: "Ola Prime", multiplier: 1.5, etaBase: 7 },
    ],
  },
  rapido: {
    base: 30,
    ratePerKm: 9,
    logo: "R",
    color: "#F97316",
    accentColor: "#F97316",
    rides: [
      { type: "bike" as RideType, name: "Rapido Bike", multiplier: 1, etaBase: 3 },
      { type: "economy" as RideType, name: "Rapido Auto", multiplier: 1.3, etaBase: 5 },
    ],
  },
};

function seededRandom(seed: number): number {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function simulateDistance(pickup: string, drop: string): number {
  // Deterministic but varied distance based on input strings
  const hash = (pickup + drop).split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  return 3 + (hash % 22); // 3–24 km
}

function calculateFare(
  base: number,
  rate: number,
  distance: number,
  surge: number,
  multiplier: number
): number {
  return Math.round((base + distance * rate * multiplier) * surge);
}

function generateSurge(seed: number): number {
  const raw = seededRandom(seed);
  // Surge 1.0–2.0, weighted toward lower
  return Math.round((1 + raw * 1.0) * 10) / 10;
}

function scoreRide(ride: Omit<RideOption, "tags" | "isRecommended" | "recommendationScore">): number {
  // Score 0-100: lower price = better, lower eta = better, higher rating = better
  const priceScore = Math.max(0, 100 - (ride.price / 5));
  const etaScore = Math.max(0, 100 - ride.eta * 4);
  const ratingScore = (ride.rating - 3) * 25;
  return priceScore * 0.45 + etaScore * 0.35 + ratingScore * 0.2;
}

function buildDeepLink(provider: Provider, pickup: string, drop: string): string {
  const links: Record<Provider, string> = {
    uber: `https://m.uber.com/ul/?action=setPickup&pickup[formatted_address]=${encodeURIComponent(pickup)}&dropoff[formatted_address]=${encodeURIComponent(drop)}`,
    ola: `https://book.olacabs.com/?pickup_name=${encodeURIComponent(pickup)}&drop_name=${encodeURIComponent(drop)}`,
    rapido: `https://rapido.bike/`,
  };
  return links[provider];
}

export function computeFares(req: FareRequest): FareResponse {
  const distance = req.distance ?? simulateDistance(req.pickup, req.drop);
  const travelTime = Math.round(distance * 2.5 + 5); // avg ~2.5 min/km + 5 min buffer
  const now = Date.now();
  const seedBase = now % 1000; // changes each second for live feel

  const rides: Omit<RideOption, "tags" | "isRecommended" | "recommendationScore">[] = [];

  let surgeActive = false;

  Object.entries(PROVIDERS).forEach(([providerKey, config], pIdx) => {
    config.rides.forEach((ride, rIdx) => {
      const surgeSeed = seedBase + pIdx * 100 + rIdx * 10;
      const surge = generateSurge(surgeSeed);
      if (surge > 1.3) surgeActive = true;

      const price = calculateFare(config.base, config.ratePerKm, distance, surge, ride.multiplier);
      const variation = Math.round(price * 0.12);
      const eta = Math.max(2, ride.etaBase + Math.floor(seededRandom(surgeSeed + 1) * 5));
      const rating = 3.5 + seededRandom(pIdx * 7 + rIdx) * 1.5;

      rides.push({
        id: `${providerKey}-${ride.type}`,
        provider: providerKey as Provider,
        rideType: ride.type,
        displayName: ride.name,
        price,
        priceMin: price - variation,
        priceMax: price + variation,
        eta,
        rating: Math.round(rating * 10) / 10,
        surge,
        distance,
        logo: config.logo,
        color: config.color,
        accentColor: config.accentColor,
        deepLink: buildDeepLink(providerKey as Provider, req.pickup, req.drop),
      });
    });
  });

  // Compute scores
  const scored = rides.map((r) => ({ ...r, score: scoreRide(r) }));
  scored.sort((a, b) => b.score - a.score);

  const minPrice = Math.min(...scored.map((r) => r.price));
  const minEta = Math.min(...scored.map((r) => r.eta));

  // Tag assignment
  const taggedRides: RideOption[] = scored.map((r, i) => {
    const tags: Tag[] = [];
    if (r.price === minPrice) tags.push("cheapest");
    if (r.eta === minEta) tags.push("fastest");
    if (i === 0) tags.push("best_value");
    if (r.rideType === "premium") tags.push("premium");
    if (r.rideType === "bike") tags.push("eco");

    return {
      ...r,
      tags,
      isRecommended: i === 0,
      recommendationScore: Math.round(r.score),
    };
  });

  const bestRide = taggedRides[0];

  // Prediction logic
  const avgSurge = scored.reduce((s, r) => s + r.surge, 0) / scored.length;
  const surgeHigh = avgSurge > 1.4;
  const confidence = surgeHigh
    ? Math.round(55 + seededRandom(seedBase + 99) * 20)
    : Math.round(70 + seededRandom(seedBase + 88) * 25);

  const waitSavings = surgeHigh ? Math.round(bestRide.price * 0.2) : 0;
  const waitTime = surgeHigh ? 8 + Math.round(seededRandom(seedBase + 77) * 7) : 0;

  const prediction: Prediction = surgeHigh
    ? {
        suggestion: "wait",
        confidence,
        reason: `Surge pricing active (${avgSurge.toFixed(1)}×). Waiting ~${waitTime} min could save ₹${waitSavings}.`,
        waitSavings,
        waitTime,
      }
    : {
        suggestion: "book_now",
        confidence,
        reason: "Prices are stable right now. No surge detected — ideal time to book.",
      };

  return {
    rides: taggedRides,
    bestRide,
    prediction,
    meta: {
      distance,
      duration: travelTime,
      timestamp: now,
      surgeActive,
    },
  };
}
