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

  const h2025 = Math.max(18, Math.round((totalContributions2025 / maxVal) * 160));
  const h2026 = Math.max(22, Math.round((total2026 / maxVal) * 160));

  const grew = (deltaPct ?? 0) >= 0;

  return (
    <div className="no-scrollbar relative flex h-full w-full flex-col justify-between overflow-y-auto bg-[#1B0736] p-5 text-white sm:p-6">
      <svg
        viewBox="0 0 400 720"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <path
          d="M -30 430 C 120 350, 260 520, 440 380 L 440 740 L -30 740 Z"
          fill="#FF2E93"
          opacity="0.22"
        />
        <circle cx="40" cy="140" r="130" fill="#8B5CF6" opacity="0.28" />
      </svg>
      <div className="noise-overlay pointer-events-none absolute inset-0" />

      <div className="pointer-events-none -right-6 top-24 absolute select-none font-display text-[92px] font-extrabold leading-none text-white/[0.05]">
        25→26
      </div>

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 pt-5"
      >
        <div className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#FDE047]">
          03 // The Evolution
        </div>
        <h2 className="mt-2 font-display text-3xl font-extrabold leading-[1.02] tracking-tight">
          {isFirstYear
            ? "A brand-new era unlocked."
            : grew
              ? "You leveled up hard."
              : "Focused over noisy."}
        </h2>
        <p className="mt-1.5 text-xs text-white/75">
          {isFirstYear
            ? "Your 2026 commits put you on the map."
            : "2025 baseline vs. everything shipped in 2026."}
        </p>
      </motion.div>

      {/* Dual Pill Bars + Bold Delta Callout */}
      <div className="relative z-10 my-auto flex flex-col items-center">
        {!isFirstYear && deltaPct !== null && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.16, type: "spring" }}
            className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#B9FF66] px-4 py-1.5 font-mono text-sm font-extrabold text-black shadow-lg"
          >
            <TrendingUp className="h-4 w-4" />
            {deltaPct >= 0 ? `+${deltaPct}% vs 2025` : `${deltaPct}% vs 2025`}
          </motion.div>
        )}

        {isFirstYear && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#FDE047] px-4 py-1.5 font-mono text-sm font-extrabold text-black shadow-lg"
          >
            <Sparkles className="h-4 w-4" />
            Fresh 2026 Debut
          </motion.div>
        )}

        <div className="flex w-full items-end justify-center gap-10 px-4 pt-2">
          {/* 2025 Pill Column */}
          <div className="flex flex-col items-center">
            <span className="mb-2 font-mono text-sm font-bold text-white/75">
              <AnimatedCounter value={totalContributions2025} />
            </span>
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: h2025 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="w-20 rounded-t-3xl bg-white/20"
            />
            <span className="mt-2.5 font-mono text-xs font-bold tracking-widest text-white/65">
              2025
            </span>
          </div>

          {/* 2026 Pill Column */}
          <div className="flex flex-col items-center">
            <span className="mb-2 font-mono text-base font-extrabold text-[#B9FF66]">
              <AnimatedCounter value={total2026} />
            </span>
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: h2026 }}
              transition={{ duration: 0.85, delay: 0.3 }}
              className="w-24 rounded-t-3xl bg-gradient-to-t from-[#00F5D4] via-[#4ADE80] to-[#B9FF66] shadow-[0_0_35px_rgba(185,255,102,0.35)]"
            />
            <span className="mt-2.5 font-mono text-xs font-extrabold tracking-widest text-[#B9FF66]">
              2026
            </span>
          </div>
        </div>
      </div>

      {/* Sleek Streak Evolution Row */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="relative z-10 flex items-center justify-between rounded-2xl border border-white/15 bg-black/40 px-4 py-3.5"
      >
        <div>
          <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-white/55">
            Streak Evolution
          </div>
          <div className="font-display text-lg font-extrabold text-white">
            {streak2025 > 0
              ? `${streak2025}d → ${data.calendar.longestStreak.count}d`
              : `${data.calendar.longestStreak.count}-day peak streak`}
          </div>
        </div>
        <span className="rounded-full bg-[#FF2E93] px-3 py-1 font-mono text-xs font-extrabold text-white">
          {streakDelta >= 0 ? `+${streakDelta}d` : `${streakDelta}d`}
        </span>
      </motion.div>
    </div>
  );
}
