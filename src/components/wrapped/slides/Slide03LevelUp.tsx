"use client";

import { motion } from "framer-motion";
import { TrendingUp, Sparkles } from "lucide-react";
import { AnimatedCounter } from "@/components/wrapped/AnimatedCounter";
import type { WrappedData } from "@/types/wrapped";

export function Slide03LevelUp({ data }: { data: WrappedData }) {
  const { totalContributions2025, deltaPct, isFirstYear, streak2025, streakDelta } =
    data.comparison2025;
  const total2026 = data.totals.totalContributions;
  const maxVal = Math.max(total2026, totalContributions2025, 1);

  const h2025 = Math.max(12, Math.round((totalContributions2025 / maxVal) * 145));
  const h2026 = Math.max(18, Math.round((total2026 / maxVal) * 145));

  const grew = (deltaPct ?? 0) >= 0;

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#2E0854] via-[#581C87] to-[#D946EF] p-6 text-white">
      <div className="halftone-overlay pointer-events-none absolute inset-0 opacity-25" />

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 pt-4"
      >
        <span className="inline-block rounded-full border border-white/30 bg-black/30 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#FDE047]">
          03 · The Evolution
        </span>
        <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight">
          {isFirstYear
            ? "A Brand-New Era Unlocked."
            : grew
              ? "You Leveled Up Hard."
              : "Quality Over Noise."}
        </h2>
        <p className="mt-1 text-xs text-white/80">
          {isFirstYear
            ? "Your 2026 story launched onto the GitHub radar."
            : "Comparing your 2025 baseline against everything you shipped in 2026."}
        </p>
      </motion.div>

      {/* Dual Comparison Bar Visual */}
      <div className="relative z-10 my-auto flex flex-col items-center">
        {!isFirstYear && deltaPct !== null && (
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border-2 border-black bg-[#B9FF66] px-4 py-1.5 font-mono text-sm font-extrabold text-black shadow-[4px_4px_0px_#000]"
          >
            <TrendingUp className="h-4 w-4" />
            {deltaPct >= 0 ? `+${deltaPct}% vs 2025` : `${deltaPct}% vs 2025`}
          </motion.div>
        )}

        {isFirstYear && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border-2 border-black bg-[#FDE047] px-4 py-1.5 font-mono text-sm font-extrabold text-black shadow-[4px_4px_0px_#000]"
          >
            <Sparkles className="h-4 w-4" />
            Fresh 2026 Debut
          </motion.div>
        )}

        <div className="flex w-full items-end justify-center gap-8 rounded-3xl border border-white/20 bg-black/30 px-6 py-6 backdrop-blur-md">
          {/* 2025 Bar */}
          <div className="flex flex-col items-center">
            <span className="mb-2 font-mono text-sm font-bold text-white/75">
              <AnimatedCounter value={totalContributions2025} />
            </span>
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: h2025 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="w-20 rounded-t-2xl border-2 border-white/30 bg-white/25"
            />
            <span className="mt-2 font-mono text-xs font-bold uppercase tracking-wider text-white/70">
              2025
            </span>
          </div>

          {/* 2026 Bar */}
          <div className="flex flex-col items-center">
            <span className="mb-2 font-mono text-sm font-extrabold text-[#B9FF66]">
              <AnimatedCounter value={total2026} />
            </span>
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: h2026 }}
              transition={{ duration: 0.85, delay: 0.35 }}
              className="w-24 rounded-t-2xl border-2 border-black bg-gradient-to-t from-[#00F5D4] to-[#B9FF66] shadow-[0_0_30px_rgba(185,255,102,0.45)]"
            />
            <span className="mt-2 font-mono text-xs font-extrabold uppercase tracking-wider text-[#B9FF66]">
              2026
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Streak Growth Card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
        className="relative z-10 flex items-center justify-between rounded-2xl border-2 border-black bg-white p-4 text-black shadow-[4px_4px_0px_#000]"
      >
        <div>
          <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-black/60">
            Streak Evolution
          </div>
          <div className="font-display text-lg font-extrabold">
            {streak2025 > 0
              ? `${streak2025}d → ${data.calendar.longestStreak.count}d`
              : `${data.calendar.longestStreak.count}-day peak streak`}
          </div>
        </div>
        <span className="rounded-xl bg-[#581C87] px-3 py-1.5 font-mono text-xs font-bold text-white">
          {streakDelta >= 0 ? `+${streakDelta}d streak` : `${streakDelta}d`}
        </span>
      </motion.div>
    </div>
  );
}

