// app/layout.tsx
import type { Metadata, Viewport } from "next";
import { DM_Sans, DM_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Cab Compare – Smart Fare Insights",
  description: "Compare Uber, Ola & Rapido fares instantly. Know when to book, when to wait.",
  keywords: ["cab compare", "uber", "ola", "rapido", "ride hailing", "fare comparison"],
  openGraph: {
    title: "Cab Compare",
    description: "Smart fare comparison across all ride platforms.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAFAF8",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfair.variable} ${dmMono.variable}`}>
      <body className="font-sans bg-paper text-ink antialiased min-h-screen">{children}</body>
    </html>
  );
}
