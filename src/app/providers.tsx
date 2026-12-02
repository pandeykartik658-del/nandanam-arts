"use client";

import { LazyMotion, domAnimation } from "framer-motion";

// Only the animation features the site uses are loaded here. Components use
// the lightweight `m` component; the few that need drag or layout animations
// (StageCarousel, RotatingShowcase) import the full `motion` themselves, so
// that code ships only with the pages that use them.
export function Providers({ children }: { children: React.ReactNode }) {
  return <LazyMotion features={domAnimation}>{children}</LazyMotion>;
}
