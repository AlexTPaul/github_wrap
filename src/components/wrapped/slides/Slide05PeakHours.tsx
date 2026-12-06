"use client";

import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import type { WrappedData } from "@/types/wrapped";

export function Slide05PeakHours({ data }: { data: WrappedData }) {
  const { distribution, peakHour, peakLabel, nightPct, morningPct, afternoonPct, eveningPct, hasTimeData } =
    data.hourly;
  const maxBin = Math.max(...distribution, 1);

  const vibeHeadline = !hasTimeData
    ? "Operating in total stealth."
    : nightPct >= 40
      ? "Midnight is your prime time."
      : morningPct >= 40
        ? "Shipping before sunrise."
        : afternoonPct >= 38
          ? "Peak daylight flow state."
          : "Golden-hour code machine.";

  return (
    <div className="no-scrollbar relative flex h-full w-full flex-col justify-between overflow-y-auto bg-[#1D0B04] p-5 text-white sm:p-6">
      <svg
        viewBox="0 0 400 720"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <circle cx="340" cy="180" r="170" fill="#FF6B35" opacity="0.24" />
        <circle cx="40" cy="610" r="140" fill="#FACC15" opacity="0.14" />
      </svg>
      <div className="noise-overlay pointer-events-none absolute inset-0" />

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 pt-5"
      >
        <div className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#FDE047]">
          05 // Clockwork
        </div>
        <h2 className="mt-2 font-display text-3xl font-extrabold leading-[1.02] tracking-tight">
          {vibeHeadline}
        </h2>
      </motion.div>

      {/* Peak Hour Hero Callout */}
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.14 }}
        className="relative z-10 rounded-3xl bg-gradient-to-r from-[#FF6B35] to-[#FACC15] p-4 text-black shadow-xl"
      >
        <div className="flex items-center gap-1.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-black/75">
          <Clock className="h-3.5 w-3.5" />
          Peak Commit Window
        </div>
        <div className="mt-1 font-display text-3xl font-extrabold tracking-tight">
          {hasTimeData ? peakLabel : `Top Day: ${data.calendar.favoriteDayOfWeek}`}
        </div>
      </motion.div>

      {/* 24-Hour Equalizer Bars */}
      <div className="relative z-10 rounded-3xl border border-white/10 bg-black/45 p-4">
        <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-white/65">
          <span>24h Commit Equalizer</span>
          <span>Author Local Time</span>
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
                transition={{ delay: 0.18 + hour * 0.015, duration: 0.45 }}
                title={`${hour}:00 (${count} commits)`}
                className={`flex-1 rounded-full ${
                  isPeak
                    ? "bg-[#B9FF66] shadow-[0_0_12px_#B9FF66]"
                    : count > 0
                      ? "bg-[#FB923C]/90"
                      : "bg-white/15"
                }`}
              />
            );
          })}
        </div>

        <div className="mt-2 flex justify-between font-mono text-[9px] text-white/55">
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
            className="rounded-2xl border border-white/10 bg-white/[0.06] px-2 py-2.5 text-center"
          >
            <div className="text-base">{q.emoji}</div>
            <div className="mt-0.5 font-display text-base font-extrabold">
              {hasTimeData ? `${q.val}%` : "—"}
            </div>
            <div className="font-mono text-[9px] uppercase text-white/60">
              {q.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
