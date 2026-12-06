"use client";

import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import type { WrappedData } from "@/types/wrapped";

export function Slide05PeakHours({ data }: { data: WrappedData }) {
  const { distribution, peakHour, peakLabel, nightPct, morningPct, afternoonPct, eveningPct, hasTimeData } =
    data.hourly;
  const maxBin = Math.max(...distribution, 1);

  const vibeHeadline = !hasTimeData
    ? "You operate in total stealth."
    : nightPct >= 40
      ? "Midnight is your prime time."
      : morningPct >= 40
        ? "You ship before sunrise."
        : afternoonPct >= 38
          ? "Peak daylight flow state."
          : "Golden-hour code machine.";

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#230903] via-[#7C2D12] to-[#FF6B35] p-6 text-white">
      <div className="pointer-events-none -right-14 top-12 absolute h-52 w-52 rounded-full bg-[#FACC15]/25 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 pt-4"
      >
        <span className="inline-block rounded-full border border-white/25 bg-black/35 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#FDE047]">
          05 · Clockwork
        </span>
        <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight">
          {vibeHeadline}
        </h2>
      </motion.div>

      {/* Peak Hour Hero Pill */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.16 }}
        className="relative z-10 rounded-3xl border-2 border-black bg-[#FDE047] p-4 text-center text-black shadow-[5px_5px_0px_#000]"
      >
        <div className="flex items-center justify-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-black/70">
          <Clock className="h-3.5 w-3.5" />
          Peak Commit Window
        </div>
        <div className="mt-1 font-display text-3xl font-extrabold">
          {hasTimeData ? peakLabel : `Favorite: ${data.calendar.favoriteDayOfWeek}`}
        </div>
      </motion.div>

      {/* 24-Hour Equalizer Bars */}
      <div className="relative z-10 rounded-3xl border border-white/20 bg-black/35 p-4 backdrop-blur-md">
        <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-white/70">
          <span>24-Hour Commit Equalizer</span>
          <span>Local Author Time</span>
        </div>

        <div className="flex h-28 items-end gap-[3px]">
          {distribution.map((count, hour) => {
            const pct = hasTimeData
              ? Math.max(8, Math.round((count / maxBin) * 100))
              : 15 + ((hour * 7) % 35);
            const isPeak = hasTimeData && hour === peakHour;
            return (
              <motion.div
                key={hour}
                initial={{ height: "6%" }}
                animate={{ height: `${pct}%` }}
                transition={{ delay: 0.2 + hour * 0.015, duration: 0.45 }}
                title={`${hour}:00 (${count} commits)`}
                className={`flex-1 rounded-t-sm ${
                  isPeak
                    ? "bg-[#B9FF66] shadow-[0_0_12px_#B9FF66]"
                    : count > 0
                      ? "bg-[#FDBA74]/85"
                      : "bg-white/15"
                }`}
              />
            );
          })}
        </div>

        <div className="mt-1.5 flex justify-between font-mono text-[9px] text-white/60">
          <span>12 AM</span>
          <span>6 AM</span>
          <span>12 PM</span>
          <span>6 PM</span>
          <span>11 PM</span>
        </div>
      </div>

      {/* Time-of-day Quadrants */}
      <div className="relative z-10 grid grid-cols-4 gap-2">
        {[
          { label: "Morning", emoji: "🌅", val: morningPct },
          { label: "Afternoon", emoji: "☀️", val: afternoonPct },
          { label: "Evening", emoji: "🌆", val: eveningPct },
          { label: "Night", emoji: "🌙", val: nightPct },
        ].map((q) => (
          <div
            key={q.label}
            className="rounded-2xl border border-white/15 bg-black/30 px-2 py-2.5 text-center"
          >
            <div className="text-base">{q.emoji}</div>
            <div className="mt-0.5 font-display text-base font-extrabold">
              {hasTimeData ? `${q.val}%` : "—"}
            </div>
            <div className="font-mono text-[9px] uppercase text-white/65">
              {q.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

