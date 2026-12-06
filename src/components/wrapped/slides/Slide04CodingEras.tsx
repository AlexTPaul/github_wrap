"use client";

import { motion } from "framer-motion";
import { Flame, Palmtree } from "lucide-react";
import type { WrappedData } from "@/types/wrapped";

function formatShortDate(isoDate: string | null): string {
  if (!isoDate) return "";
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) return isoDate;
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${months[month - 1]} ${day}`;
}

function buildSmoothCurve(points: Array<{ x: number; y: number }>): string {
  if (points.length === 0) return "";
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

  let path = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const curr = points[i];
    const next = points[i + 1];
    const midX = ((curr.x + next.x) / 2).toFixed(1);
    const midY = ((curr.y + next.y) / 2).toFixed(1);
    path += ` Q ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}, ${midX} ${midY}`;
  }
  const last = points[points.length - 1];
  path += ` T ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
  return path;
}

export function Slide04CodingEras({ data }: { data: WrappedData }) {
  const months = data.calendar.monthlyStats;
  const hasContributions = data.totals.totalContributions > 0;
  const maxMonth = Math.max(...months.map((m) => m.count), 1);

  const width = 320;
  const height = 102;
  const points = months.map((m, i) => {
    const x = (i / 11) * (width - 20) + 10;
    const y = height - 14 - (m.count / maxMonth) * (height - 28);
    return { x, y, m };
  });

  const linePath = buildSmoothCurve(points);
  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${height} L ${points[0].x.toFixed(1)} ${height} Z`;
  const mvpPoint = points[data.calendar.mvpMonth.monthIndex] || points[0];

  const streakRange =
    data.calendar.longestStreak.startDate && data.calendar.longestStreak.endDate
      ? `${formatShortDate(data.calendar.longestStreak.startDate)} – ${formatShortDate(data.calendar.longestStreak.endDate)}`
      : `${data.calendar.activeDays} active days`;

  const droughtRange =
    data.calendar.longestDrought.startDate && data.calendar.longestDrought.endDate
      ? `${formatShortDate(data.calendar.longestDrought.startDate)} – ${formatShortDate(data.calendar.longestDrought.endDate)}`
      : "Longest offline break";

  return (
    <div className="no-scrollbar relative flex h-full w-full flex-col justify-between overflow-y-auto bg-[#041821] p-5 text-white sm:p-6">
      <svg
        viewBox="0 0 400 720"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <circle cx="330" cy="110" r="145" fill="#00F5D4" opacity="0.14" />
        <path
          d="M -20 550 Q 190 480 420 560 L 420 740 L -20 740 Z"
          fill="#0B3948"
          opacity="0.65"
        />
      </svg>
      <div className="noise-overlay pointer-events-none absolute inset-0" />

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 pt-5"
      >
        <div className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#00F5D4]">
          04 // Coding Eras
        </div>
        <h2 className="mt-2 font-display text-3xl font-extrabold leading-[1.02] tracking-tight">
          {hasContributions ? (
            <>
              <span className="text-[#00F5D4]">{data.calendar.mvpMonth.fullMonth}</span>{" "}
              stole the show.
            </>
          ) : (
            "Quiet Year — Saving energy for 2027."
          )}
        </h2>
      </motion.div>

      {/* Smooth Monthly Waveform */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.16 }}
        className="relative z-10 rounded-3xl border border-white/10 bg-black/45 p-4"
      >
        <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-white/65">
          <span>Jan – Dec Rhythm</span>
          <span className="font-bold text-[#00F5D4]">
            {hasContributions
              ? `Peak ${data.calendar.mvpMonth.count} in ${data.calendar.mvpMonth.month}`
              : "0 public activity"}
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
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.0, ease: "easeOut" }}
          />
          {hasContributions && (
            <circle
              cx={mvpPoint.x}
              cy={mvpPoint.y}
              r="6"
              fill="#B9FF66"
              stroke="#041821"
              strokeWidth="2.5"
            />
          )}
        </svg>

        <div className="mt-1 flex justify-between font-mono text-[9px] text-white/50">
          {months.map((m) => (
            <span
              key={m.month}
              className={
                hasContributions && m.monthIndex === data.calendar.mvpMonth.monthIndex
                  ? "font-bold text-[#B9FF66]"
                  : ""
              }
            >
              {m.month.slice(0, 1)}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Streak vs Touch-Grass */}
      <div className="relative z-10 grid grid-cols-2 gap-2.5">
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.28 }}
          className="rounded-2xl bg-[#B9FF66] p-3.5 text-black"
        >
          <div className="flex items-center gap-1.5 font-mono text-[10px] font-extrabold uppercase">
            <Flame className="h-3.5 w-3.5" />
            Longest Streak
          </div>
          <div className="mt-1 font-display text-3xl font-extrabold">
            {data.calendar.longestStreak.count}d
          </div>
          <div className="mt-0.5 truncate font-mono text-[10px] font-semibold text-black/70">
            {streakRange}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.34 }}
          className="rounded-2xl border border-white/15 bg-white/10 p-3.5 text-white"
        >
          <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase text-[#FDE047]">
            <Palmtree className="h-3.5 w-3.5" />
            Touch-Grass
          </div>
          <div className="mt-1 font-display text-3xl font-extrabold">
            {data.calendar.longestDrought.count}d
          </div>
          <div className="mt-0.5 truncate font-mono text-[10px] text-white/65">
            {droughtRange}
          </div>
        </motion.div>
      </div>

      {/* Weekday vs Weekend Bar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        className="relative z-10 space-y-1.5 border-t border-white/15 pt-3"
      >
        <div className="flex justify-between font-mono text-[10px] sm:text-[11px]">
          <span>Weekdays {data.calendar.weekdayPct}%</span>
          <span className="font-bold text-[#00F5D4]">
            Top day: {data.calendar.favoriteDayOfWeek}
          </span>
          <span>Weekends {data.calendar.weekendPct}%</span>
        </div>
        <div className="flex h-2 w-full overflow-hidden rounded-full bg-white/15">
          <div
            style={{ width: `${data.calendar.weekdayPct}%` }}
            className="h-full bg-[#00F5D4]"
          />
          <div
            style={{ width: `${data.calendar.weekendPct}%` }}
            className="h-full bg-[#FF2E93]"
          />
        </div>
        {data.calendar.busiestDay.date && data.calendar.busiestDay.count > 0 && (
          <div className="text-center font-mono text-[10px] text-white/70">
            Biggest single day:{" "}
            <span className="font-bold text-white">
              {data.calendar.busiestDay.count} contributions
            </span>{" "}
            ({formatShortDate(data.calendar.busiestDay.date)})
          </div>
        )}
      </motion.div>
    </div>
  );
}
