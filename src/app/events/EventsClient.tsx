"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { CalendarDays } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";

import PageVeilTransition from "@/components/PageVeilTransition";
import MovingBackground from "@/components/MovingBackground";
import ScrollProgress from "@/components/ScrollProgress";
import Petals from "@/components/Petals";
import KineticSubtitle from "@/components/KineticSubtitle";
import type { StageItem } from "@/components/StageCarousel";
import SocialSidebar from "@/components/SocialSidebar";
import Footer from "@/components/Footer";

// Client-only: these use random values / window and would mismatch on hydration
const FloatingElements = dynamic(() => import("@/components/FloatingElements"), { ssr: false });
const StageCarousel = dynamic(() => import("@/components/StageCarousel"), { ssr: false });

const logo = "/assets/logo.png";

const logoMask = {
  WebkitMaskImage: `url(${logo})`,
  WebkitMaskSize: "contain",
  WebkitMaskRepeat: "no-repeat",
  WebkitMaskPosition: "center",
  maskImage: `url(${logo})`,
  maskSize: "contain",
  maskRepeat: "no-repeat",
  maskPosition: "center",
} as const;

const Glyph = ({ reverse = false }: { reverse?: boolean }) => (
  <div className="relative flex items-center justify-center">
    <motion.div
      className="absolute bg-primary/50 rounded-full blur-2xl z-0"
      style={{ width: "160%", height: "160%" }}
      animate={{ rotate: reverse ? -360 : 360, scale: [1, 1.4, 1] }}
      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
    />
    <span className="text-3xl md:text-4xl text-primary relative z-10 block drop-shadow-[0_0_15px_hsl(320,55%,55%,0.8)]">◈</span>
  </div>
);

const Divider = () => (
  <div className="flex items-center justify-center gap-4 py-8 relative z-10">
    <div className="h-[1px] w-24 bg-gradient-to-r from-transparent to-primary/30" />
    <span className="text-primary/40 text-xs">◆</span>
    <div className="h-[1px] w-24 bg-gradient-to-l from-transparent to-primary/30" />
  </div>
);

export default function EventsClient({ items }: { items: StageItem[] }) {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const { scrollYProgress: heroProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(heroProgress, [0, 1], [0, 100]);
  const heroOpacity = useTransform(heroProgress, [0, 0.8], [1, 0]);

  // Cursor light (desktop only, respects reduced motion)
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const springX = useSpring(cursorX, { stiffness: 50, damping: 20 });
  const springY = useSpring(cursorY, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const isReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || isReducedMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX - 180);
      cursorY.set(e.clientY - 180);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [cursorX, cursorY]);

  return (
    <PageVeilTransition pageKey="events">
      <div className="noise-overlay min-h-screen relative text-foreground selection:bg-primary/30">
        {/* Background Chrome */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
          <MovingBackground speed={3} />
        </div>
        <FloatingElements />
        <ScrollProgress />
        <Petals count={6} slow />

        {/* Cursor Light */}
        <motion.div
          className="fixed pointer-events-none z-[30] rounded-full mix-blend-screen opacity-80"
          style={{ x: springX, y: springY, width: 360, height: 360, background: "radial-gradient(circle, hsl(320 55% 55% / 0.3) 0%, transparent 70%)", willChange: "transform, opacity" }}
        />

        {/* Hero */}
        <motion.section
          ref={heroRef}
          style={{ y: heroY, opacity: heroOpacity }}
          className="min-h-[60vh] overflow-hidden flex flex-col items-center justify-center text-center relative z-10 px-4 pt-12"
        >
          <div className="relative mb-12 flex items-center justify-center gap-6 md:gap-10">
            <Glyph />
            <Image src={logo} alt="" width={128} height={128} priority className="hidden" aria-hidden="true" />
            <div className="w-28 h-28 md:w-32 md:h-32 bg-gradient-wine-shift" style={logoMask} />
            <Glyph reverse />
          </div>

          <div className="glass-surface glow-wine rounded-full px-6 py-2.5 mb-8">
            <span className="text-[12px] tracking-[6px] uppercase font-display text-primary">Nandanam Art Foundation</span>
          </div>

          <h1 className="font-display whitespace-nowrap text-[15vw] sm:text-6xl lg:text-[5rem] tracking-[5px] mb-2 flex gap-2">
            {"EVENTS".split("").map((char, i) => (
              <motion.span
                key={i}
                className="text-gradient-wine inline-block"
                initial={{ y: 120, rotateX: -90 }}
                animate={{ y: 0, rotateX: 0 }}
                transition={{ duration: 0.8, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
              >
                {char}
              </motion.span>
            ))}
          </h1>

          <div className="h-8 mb-4">
            <KineticSubtitle words={["Dance", "Music", "Community", "Celebration"]} />
          </div>

          <p className="font-body text-base md:text-lg text-white/90 max-w-[560px] leading-[2] mb-8">
            NAF actively conducts artistic and cultural events at the community level, providing a platform for the students of NCA and other amateur artists.
          </p>
        </motion.section>

        {/* Upcoming Events */}
        <section id="upcoming" className="py-16 md:py-24 relative z-10">
          <div className="max-w-7xl mx-auto px-6 mb-10 md:mb-16 text-center flex flex-col items-center">
            <div className="relative inline-block mb-4 w-full">
              <span className="absolute inset-0 flex items-center justify-center font-display text-[10rem] sm:text-[15rem] md:text-[20rem] text-white/5 pointer-events-none -translate-y-12 select-none">◈</span>
              <div className="relative z-10 flex flex-col items-center">
                <h2 className="font-display text-4xl md:text-5xl tracking-[4px] text-gradient-wine">Upcoming Events</h2>
              </div>
            </div>
            {items.length > 1 && (
              <p className="font-luxury text-lg text-white/90 italic max-w-2xl mx-auto">
                Use the arrows or swipe to browse.
              </p>
            )}
          </div>

          {items.length > 0 ? (
            <StageCarousel items={items} Icon={CalendarDays} />
          ) : (
            <div className="flex justify-center px-6">
              <div className="glass-surface glow-wine rounded-full px-8 py-3 border border-primary/30 text-center">
                <span className="text-[13.5px] md:text-[15.5px] tracking-[2px] font-display text-primary/90">
                  No upcoming events right now. Stay tuned for updates.
                </span>
              </div>
            </div>
          )}
        </section>

        <Divider />

        {/* Closing */}
        <section id="closing" className="pb-0 relative z-10 text-center px-4">
          <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/past-events" className="inline-block px-8 py-3 border border-primary/30 rounded-full font-display uppercase tracking-[3px] text-sm text-primary hover:bg-primary/10 transition-colors">
              View Past Events
            </Link>
            <Link href="/#heritage" className="inline-block px-8 py-3 border border-primary/30 rounded-full font-display uppercase tracking-[3px] text-sm text-primary hover:bg-primary/10 transition-colors">
              Return to Sanctum
            </Link>
          </div>
        </section>

        <SocialSidebar />
        <Footer />
      </div>
    </PageVeilTransition>
  );
}
