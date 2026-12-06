"use client";

import { motion } from "framer-motion";
import { GitCommitHorizontal, GitPullRequest, MessageSquareCode, CircleDot } from "lucide-react";
import { AnimatedCounter } from "@/components/wrapped/AnimatedCounter";
import type { WrappedData } from "@/types/wrapped";

export function Slide02Output({ data }: { data: WrappedData }) {
  const weeklyAvg = Math.max(1, Math.round(data.totals.totalContributions / 49));

  const breakdown = [
    {
      label: "Commits",
      value: data.totals.commits,
      icon: GitCommitHorizontal,
      bg: "bg-[#B9FF66] text-black",
    },
    {
      label: "Pull Requests",
      value: data.totals.pullRequests,
      icon: GitPullRequest,
      bg: "bg-[#00F5D4] text-black",
    },
    {
      label: "Code Reviews",
      value: data.totals.reviews,
      icon: MessageSquareCode,
      bg: "bg-[#FF2E93] text-white",
    },
    {
      label: "Issues",
      value: data.totals.issues,
      icon: CircleDot,
      bg: "bg-[#FACC15] text-black",
    },
  ];

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-b from-[#0C1912] via-[#102A1E] to-[#0A0A0F] p-6 text-white">
      <div className="pointer-events-none -right-12 top-10 absolute h-56 w-56 rounded-full bg-[#1ED760]/25 blur-3xl" />
      <div className="pointer-events-none -left-12 bottom-10 absolute h-56 w-56 rounded-full bg-[#B9FF66]/15 blur-3xl" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 pt-4"
      >
        <span className="inline-block rounded-full border border-[#B9FF66]/40 bg-[#B9FF66]/15 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#B9FF66]">
          02 · Total Output
        </span>
        <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight">
          You didn&apos;t just push code.
          <span className="block text-[#B9FF66]">You shipped momentum.</span>
        </h2>
      </motion.div>

      {/* Big Hero Number */}
      <motion.div
        initial={{ scale: 0.86, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.15, type: "spring", stiffness: 180 }}
        className="relative z-10 my-2 rounded-3xl border-2 border-[#B9FF66] bg-black/50 p-5 text-center shadow-[0_0_40px_rgba(185,255,102,0.15)]"
      >
        <div className="font-mono text-xs uppercase tracking-widest text-white/60">
          2026 Total Contributions
        </div>
        <div className="mt-1 font-display text-6xl font-extrabold tracking-tight text-[#B9FF66]">
          <AnimatedCounter value={data.totals.totalContributions} />
        </div>
        <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 font-mono text-xs text-white/90">
          ⚡ ~{weeklyAvg} contributions every week
        </div>
      </motion.div>

      {/* 4 Breakdown Cards */}
      <div className="relative z-10 grid grid-cols-2 gap-3">
        {breakdown.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 16, rotate: idx % 2 === 0 ? -1.5 : 1.5 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ delay: 0.25 + idx * 0.08 }}
              className={`rounded-2xl border-2 border-black p-3.5 shadow-[4px_4px_0px_#000] ${item.bg}`}
            >
              <div className="flex items-center justify-between">
                <Icon className="h-4 w-4 opacity-80" />
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider opacity-75">
                  {item.label}
                </span>
              </div>
              <div className="mt-2 font-display text-3xl font-extrabold">
                <AnimatedCounter value={item.value} durationMs={850} />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Footer insight */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="relative z-10 rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-center text-xs text-white/80"
      >
        Across{" "}
        <span className="font-bold text-[#B9FF66]">
          {data.totals.repositoriesContributedTo} repositories
        </span>{" "}
        ({data.totals.externalReposCount} external OSS projects)
      </motion.div>
    </div>
  );
}

