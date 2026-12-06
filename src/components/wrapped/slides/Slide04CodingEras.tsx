"use client";

import { motion } from "framer-motion";
import { Flame, Palmtree } from "lucide-react";
import type { WrappedData } from "@/types/wrapped";

export function Slide04CodingEras({ data }: { data: WrappedData }) {
  const months = data.calendar.monthlyStats;
  const maxMonth = Math.max(...months.map((m) => m.count), 1);

  const width = 320;
  const height = 105;
  const points = months.map((m, i) => {
    const x = (i / 11) * (width - 20) + 10;
    const y = height - 14 - (m.count / maxMonth) * (height - 28);
    return { x, y, m };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");
  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${height} L ${points[0].x.toFixed(1)} ${height} Z`;

  const mvpPoint = points[data.calendar.mvpMonth.monthIndex] || points[0];

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-b from-[#041E2B] via-[#073B4C] to-[#0A0A0F] p-6 text-white">
      <div className="pointer-events-none right-0 top-16 absolute h-48 w-48 rounded-full bg-[#00F5D4]/20 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 pt-4"
      >
        <span className="inline-block rounded-full border border-[#00F5D4]/40 bg-[#00F5D4]/15 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#00F5D4]">
          04 · Coding Eras
        </span>
        <h2 className="mt-2 font-display text-2xl font-extrabold leading-tight">
          <span className="text-[#00F5D4]">{data.calendar.mvpMonth.fullMonth}</span>{" "}
          was your Main Character month.
        </h2>
      </motion.div>

      {/* Monthly Waveform Chart */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.18 }}
        className="relative z-10 rounded-3xl border border-white/15 bg-black/40 p-4 backdrop-blur-md"
      >
        <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-white/70">
          <span>JAN – DEC WAVEFORM</span>
          <span className="font-bold text-[#00F5D4]">
            Peak: {data.calendar.mvpMonth.count} in {data.calendar.mvpMonth.month}
          </span>
        </div>

        <svg viewBox={`0 0 ${width} ${height}`} className="w-full overflow-visible">
          <defs>
            <linearGradient id="eraGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00F5D4" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#00F5D4" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <path d={areaPath} fill="url(#eraGrad)" />
          <motion.path
            d={linePath}
            fill="none"
            stroke="#00F5D4"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.0, ease: "easeOut" }}
          />
          <circle
            cx={mvpPoint.x}
            cy={mvpPoint.y}
            r="6"
            fill="#B9FF66"
            stroke="#000"
            strokeWidth="2"
          />
        </svg>

        <div className="mt-1 flex justify-between font-mono text-[9px] text-white/50">
          {months.map((m) => (
            <span
              key={m.month}
              className={
                m.monthIndex === data.calendar.mvpMonth.monthIndex
                  ? "font-bold text-[#B9FF66]"
                  : ""
              }
            >
              {m.month.slice(0, 1)}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Streak vs Touch-Grass Drought */}
      <div className="relative z-10 grid grid-cols-2 gap-3">
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.32 }}
          className="rounded-2xl border-2 border-black bg-[#B9FF66] p-3.5 text-black shadow-[4px_4px_0px_#000]"
        >
          <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase">
            <Flame className="h-3.5 w-3.5" />
            Longest Streak
          </div>
          <div className="mt-1 font-display text-3xl font-extrabold">
            {data.calendar.longestStreak.count}d
          </div>
          <div className="mt-0.5 font-mono text-[10px] text-black/70">
            {data.calendar.activeDays} active days ({data.calendar.activeDaysPct}%)
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.38 }}
          className="rounded-2xl border-2 border-black bg-[#FDE047] p-3.5 text-black shadow-[4px_4px_0px_#000]"
        >
          <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase">
            <Palmtree className="h-3.5 w-3.5" />
            Touch-Grass Era
          </div>
          <div className="mt-1 font-display text-3xl font-extrabold">
            {data.calendar.longestDrought.count}d
          </div>
          <div className="mt-0.5 font-mono text-[10px] text-black/70">
            Longest offline break
          </div>
        </motion.div>
      </div>

      {/* Weekday vs Weekend Split */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.48 }}
        className="relative z-10 rounded-2xl border border-white/15 bg-white/5 p-3.5"
      >
        <div className="mb-1.5 flex justify-between font-mono text-[11px]">
          <span>Weekdays {data.calendar.weekdayPct}%</span>
          <span className="text-[#00F5D4]">
            Favorite: {data.calendar.favoriteDayOfWeek}
          </span>
          <span>Weekends {data.calendar.weekendPct}%</span>
        </div>
        <div className="flex h-3 w-full overflow-hidden rounded-full bg-white/15">
          <div
            style={{ width: `${data.calendar.weekdayPct}%` }}
            className="h-full bg-[#00F5D4]"
          />
          <div
            style={{ width: `${data.calendar.weekendPct}%` }}
            className="h-full bg-[#FF2E93]"
          />
        </div>
        {data.calendar.busiestDay.date && (
          <div className="mt-2 text-center font-mono text-[10px] text-white/75">
            Single biggest burst:{" "}
            <span className="font-bold text-white">
              {data.calendar.busiestDay.count} contributions
            </span>{" "}
            on {data.calendar.busiestDay.date}
          </div>
        )}
      </motion.div>
    </div>
  );
}
