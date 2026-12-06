"use client";

import { motion } from "framer-motion";
import { Disc3, Star, GitFork, Rocket } from "lucide-react";
import type { WrappedData } from "@/types/wrapped";

export function Slide07TopTrack({ data }: { data: WrappedData }) {
  const { topRepo, topRepos, createdIn2026Count, maintainedCount, starterLabel } =
    data.repositories;

  return (
    <div className="no-scrollbar relative flex h-full w-full flex-col justify-between overflow-y-auto bg-[#121006] p-5 text-white sm:p-6">
      <svg
        viewBox="0 0 400 720"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <circle cx="340" cy="120" r="160" fill="#FACC15" opacity="0.16" />
        <path
          d="M -20 620 C 130 560, 270 670, 420 600 L 420 740 L -20 740 Z"
          fill="#2B2409"
          opacity="0.7"
        />
      </svg>
      <div className="noise-overlay pointer-events-none absolute inset-0" />

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 pt-5"
      >
        <div className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#FACC15]">
          07 // Top Track
        </div>
        <h2 className="mt-1.5 font-display text-3xl font-extrabold leading-[1.02] tracking-tight">
          On repeat all year.
        </h2>
      </motion.div>

      {/* Hero #1 Vinyl Cover Card */}
      {topRepo ? (
        <motion.div
          initial={{ scale: 0.93, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.14 }}
          className="relative z-10 my-2 rounded-3xl bg-[#FACC15] p-4 text-black shadow-2xl"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="font-mono text-[10px] font-extrabold uppercase tracking-widest text-black/60">
                #1 Track · Flagship Repo
              </div>
              <div className="truncate font-display text-2xl font-extrabold tracking-tight">
                {topRepo.name}
              </div>
              <div className="truncate font-mono text-[11px] font-semibold text-black/65">
                {topRepo.nameWithOwner}
              </div>
            </div>
            <Disc3 className="h-9 w-9 shrink-0 animate-spin-slow text-black" />
          </div>

          {topRepo.description && (
            <p className="mt-2 line-clamp-2 text-xs font-medium text-black/80">
              {topRepo.description}
            </p>
          )}

          <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[11px] font-extrabold">
            {topRepo.commits2026 > 0 && (
              <span className="rounded-full bg-black px-3 py-1 text-[#FACC15]">
                {topRepo.commits2026} commits
              </span>
            )}
            <span className="inline-flex items-center gap-1 rounded-full bg-black/10 px-2.5 py-1">
              <Star className="h-3 w-3" /> {topRepo.stars.toLocaleString()}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-black/10 px-2.5 py-1">
              <GitFork className="h-3 w-3" /> {topRepo.forks.toLocaleString()}
            </span>
          </div>
        </motion.div>
      ) : (
        <div className="relative z-10 rounded-3xl border border-white/15 bg-white/5 p-5 text-center text-sm text-white/75">
          No public repositories found for 2026.
        </div>
      )}

      {/* Clean Editorial Tracklist #2-#5 */}
      <div className="relative z-10 divide-y divide-white/10">
        {topRepos.slice(1, 5).map((repo, idx) => (
          <motion.div
            key={repo.nameWithOwner}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.24 + idx * 0.06 }}
            className="flex items-center justify-between py-2"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="font-mono text-xs font-bold text-[#FACC15]">
                0{idx + 2}
              </span>
              <div className="min-w-0">
                <div className="truncate font-display text-sm font-bold text-white">
                  {repo.name}
                </div>
                <div className="truncate font-mono text-[10px] text-white/55">
                  {repo.primaryLanguage || "Code"} · {repo.stars} ★
                </div>
              </div>
            </div>
            <span className="shrink-0 font-mono text-xs font-semibold text-white/75">
              {repo.commits2026 > 0 ? `${repo.commits2026} commits` : "Active"}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Starter vs Finisher Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="relative z-10 flex items-center gap-2.5 border-t border-white/15 pt-3"
      >
        <Rocket className="h-4 w-4 shrink-0 text-[#B9FF66]" />
        <div className="text-xs text-white/85">
          <span className="font-bold text-[#B9FF66]">{starterLabel}:</span>{" "}
          {createdIn2026Count} new repos · {maintainedCount} maintained
        </div>
      </motion.div>
    </div>
  );
}
