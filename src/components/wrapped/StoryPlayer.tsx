"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import { playSlideChime } from "@/lib/wrapped/sound";
import type { WrappedData } from "@/types/wrapped";
import { Slide01Intro } from "./slides/Slide01Intro";
import { Slide02Output } from "./slides/Slide02Output";
import { Slide03LevelUp } from "./slides/Slide03LevelUp";
import { Slide04CodingEras } from "./slides/Slide04CodingEras";
import { Slide05PeakHours } from "./slides/Slide05PeakHours";
import { Slide06TopGenres } from "./slides/Slide06TopGenres";
import { Slide07TopTrack } from "./slides/Slide07TopTrack";
import { Slide08Archeology } from "./slides/Slide08Archeology";
import { Slide09Personality } from "./slides/Slide09Personality";
import { Slide10Summary } from "./slides/Slide10Summary";

const TOTAL_SLIDES = 10;
const AUTO_ADVANCE_MS = 7200;

const AMBIENT_COLORS = [
  "#FF2E93",
  "#1ED760",
  "#D946EF",
  "#00F5D4",
  "#FF6B35",
  "#4361EE",
  "#FACC15",
  "#BE185D",
  "#8B5CF6",
  "#B9FF66",
];

export function StoryPlayer({ data }: { data: WrappedData }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [progress, setProgress] = useState(0);

  const isActionSlide = index >= 8; // Pause auto-advance on Personality & Summary download slides

  const goNext = useCallback(() => {
    setIndex((prev) => {
      const next = prev < TOTAL_SLIDES - 1 ? prev + 1 : prev;
      if (next !== prev) playSlideChime(next, soundEnabled);
      return next;
    });
    setProgress(0);
  }, [soundEnabled]);

  const goPrev = useCallback(() => {
    setIndex((prev) => {
      const next = prev > 0 ? prev - 1 : 0;
      if (next !== prev) playSlideChime(next, soundEnabled);
      return next;
    });
    setProgress(0);
  }, [soundEnabled]);

  const jumpTo = useCallback(
    (target: number) => {
      setIndex(target);
      setProgress(0);
      playSlideChime(target, soundEnabled);
    },
    [soundEnabled],
  );

  // Auto-advance timer
  useEffect(() => {
    if (paused || isActionSlide) return;

    const tickMs = 50;
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + (tickMs / AUTO_ADVANCE_MS) * 100;
        if (next >= 100) {
          goNext();
          return 0;
        }
        return next;
      });
    }, tickMs);

    return () => clearInterval(timer);
  }, [paused, isActionSlide, goNext]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === " ") {
        e.preventDefault();
        setPaused((p) => !p);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goNext, goPrev]);

  const handleStageTap = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    if (relX < 0.34) {
      goPrev();
    } else {
      goNext();
    }
  };

  const renderSlide = () => {
    switch (index) {
      case 0:
        return <Slide01Intro data={data} />;
      case 1:
        return <Slide02Output data={data} />;
      case 2:
        return <Slide03LevelUp data={data} />;
      case 3:
        return <Slide04CodingEras data={data} />;
      case 4:
        return <Slide05PeakHours data={data} />;
      case 5:
        return <Slide06TopGenres data={data} />;
      case 6:
        return <Slide07TopTrack data={data} />;
      case 7:
        return <Slide08Archeology data={data} />;
      case 8:
        return <Slide09Personality data={data} />;
      case 9:
      default:
        return <Slide10Summary data={data} onReplay={() => jumpTo(0)} />;
    }
  };

  const ambient = AMBIENT_COLORS[index] || "#B9FF66";

  return (
    <div className="relative flex min-h-[100dvh] w-full flex-col items-center justify-between overflow-hidden bg-[#07070B] px-3 py-4 text-white">
      {/* Dynamic Ambient Backdrop */}
      <div
        style={{ backgroundColor: ambient }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-[140px] transition-colors duration-700"
      />

      {/* Top Navigation & Controls */}
      <header className="relative z-20 flex w-full max-w-[440px] items-center justify-between gap-2">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 font-mono text-xs font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          New Handle
        </Link>

        <div className="flex items-center gap-2">
          {data.dataSource === "demo" && (
            <span className="rounded-full border border-[#FACC15]/40 bg-[#FACC15]/15 px-2.5 py-1 font-mono text-[10px] font-bold text-[#FACC15]">
              SAMPLE DECK
            </span>
          )}
          {data.dataSource === "rest-limited" && (
            <span
              title="Server has no GITHUB_TOKEN set, so public REST preview was used"
              className="rounded-full border border-[#00F5D4]/40 bg-[#00F5D4]/15 px-2.5 py-1 font-mono text-[10px] font-bold text-[#00F5D4]"
            >
              PUBLIC REST
            </span>
          )}

          <button
            type="button"
            onClick={() => setSoundEnabled((s) => !s)}
            aria-label={soundEnabled ? "Mute chimes" : "Enable chimes"}
            className="rounded-full border border-white/15 bg-white/10 p-2 text-white transition hover:bg-white/20"
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5 text-[#B9FF66]" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 text-white/70" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Resume story" : "Pause story"}
            className="rounded-full border border-white/15 bg-white/10 p-2 text-white transition hover:bg-white/20"
          >
            {paused || isActionSlide ? (
              <Play className="h-3.5 w-3.5 text-[#B9FF66]" />
            ) : (
              <Pause className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </header>

      {/* Main 9:16 Stage with Desktop Arrow Buttons */}
      <div className="relative z-20 my-auto flex items-center justify-center gap-4 py-2">
        <button
          type="button"
          onClick={goPrev}
          disabled={index === 0}
          aria-label="Previous slide"
          className="hidden h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20 disabled:opacity-25 sm:flex"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>

        {/* Story Card Container */}
        <div
          onClick={handleStageTap}
          onMouseDown={() => setPaused(true)}
          onMouseUp={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
          className="relative h-[min(720px,calc(100dvh-115px))] aspect-[9/16] max-w-[calc(100vw-24px)] cursor-pointer select-none overflow-hidden rounded-[28px] border-2 border-white/20 bg-black shadow-[0_25px_80px_rgba(0,0,0,0.7)]"
        >
          {/* Segmented Top Progress Bar */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex gap-1 px-3 pt-3">
            {Array.from({ length: TOTAL_SLIDES }).map((_, i) => {
              const widthPct =
                i < index ? 100 : i === index ? (isActionSlide ? 100 : progress) : 0;
              return (
                <div
                  key={i}
                  className="h-1 flex-1 overflow-hidden rounded-full bg-white/25"
                >
                  <div
                    style={{ width: `${widthPct}%` }}
                    className="h-full rounded-full bg-white transition-[width] duration-75"
                  />
                </div>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.24 }}
              className="h-full w-full"
            >
              {renderSlide()}
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={goNext}
          disabled={index === TOTAL_SLIDES - 1}
          aria-label="Next slide"
          className="hidden h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20 disabled:opacity-25 sm:flex"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      {/* Bottom Slide Dots */}
      <footer className="relative z-20 flex items-center gap-1.5 pb-1">
        {Array.from({ length: TOTAL_SLIDES }).map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => jumpTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-2 rounded-full transition-all ${i === index
              ? "w-6 bg-[#B9FF66]"
              : "w-2 bg-white/25 hover:bg-white/50"
              }`}
          />
        ))}
      </footer>
    </div>
  );
}
