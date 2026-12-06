"use client";

import { motion } from "framer-motion";
import { AnimatedCounter } from "@/components/wrapped/AnimatedCounter";
import type { WrappedData } from "@/types/wrapped";

export function Slide02Output({ data }: { data: WrappedData }) {
  const total = data.totals.totalContributions;
  const weeklyAvg = total > 0 ? Math.max(1, Math.round(total / 49)) : 0;

  const breakdown = [
    { label: "Commits", value: data.totals.commits, accent: "#B9FF66" },
    { label: "Pull Requests", value: data.totals.pullRequests, accent: "#00F5D4" },
    { label: "Reviews", value: data.totals.reviews, accent: "#FF2E93" },
    { label: "Issues", value: data.totals.issues, accent: "#FACC15" },
  ];

  return (
    <div className="no-scrollbar relative flex h-full w-full flex-col justify-between overflow-y-auto bg-[#07140E] p-5 text-white sm:p-6">
      {/* Bold sweeping Spotify Lime SVG curve */}
      <svg
        viewBox="0 0 400 720"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <path
          d="M 0 0 L 400 0 L 400 220 C 270 280, 120 140, 0 240 Z"
          fill="#1ED760"
          opacity="0.18"
        />
        <circle cx="360" cy="560" r="140" fill="#B9FF66" opacity="0.1" />
      </svg>
      <div className="noise-overlay pointer-events-none absolute inset-0" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 pt-5"
      >
        <div className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#B9FF66]">
          02 // Total Output
        </div>
        <h2 className="mt-2 font-display text-3xl font-extrabold leading-[1.02] tracking-tight">
          {total > 0 ? (
            <>
              You shipped{" "}
              <span className="text-[#B9FF66]">real momentum.</span>
            </>
          ) : (
            <>
              Quiet year.
              <span className="block text-[#B9FF66]">Stealth mode on.</span>
            </>
          )}
        </h2>
      </motion.div>

      {/* Monumental Hero Number (unboxed, poster style) */}
      <motion.div
        initial={{ scale: 0.88, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.14, type: "spring", stiffness: 180 }}
        className="relative z-10 my-2"
      >
        <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white/55">
          Total 2026 Contributions
        </div>
        <div className="mt-1 font-display text-[72px] font-extrabold leading-[0.88] tracking-[-0.04em] text-[#B9FF66] sm:text-[82px]">
          <AnimatedCounter value={total} />
        </div>
        <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 font-mono text-xs font-semibold text-white">
          <span className="h-2 w-2 rounded-full bg-[#B9FF66]" />
          {total > 0
            ? `~${weeklyAvg} contributions per week`
            : "Saving energy for 2027"}
        </div>
      </motion.div>

      {/* Sleek Color-Accented Stat Rows */}
      <div className="relative z-10 grid grid-cols-2 gap-2.5">
        {breakdown.map((item, idx) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22 + idx * 0.07 }}
            className="rounded-2xl border border-white/10 bg-white/[0.06] p-3.5"
          >
            <div className="flex items-center gap-2">
              <span
                style={{ backgroundColor: item.accent }}
                className="h-2.5 w-2.5 rounded-full"
              />
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-white/70">
                {item.label}
              </span>
            </div>
            <div className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-white">
              <AnimatedCounter value={item.value} durationMs={850} />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Footer Strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.55 }}
        className="relative z-10 flex items-center justify-between border-t border-white/15 pt-3 font-mono text-[11px] text-white/75"
      >
        <span>{data.totals.repositoriesContributedTo} repos touched</span>
        <span className="font-bold text-[#B9FF66]">
          {data.totals.externalReposCount} external OSS
        </span>
      </motion.div>
    </div>
  );
}
