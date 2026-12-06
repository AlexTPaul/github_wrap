"use client";

import { motion } from "framer-motion";
import { Disc3, Star, GitFork, Rocket } from "lucide-react";
import type { WrappedData } from "@/types/wrapped";

export function Slide07TopTrack({ data }: { data: WrappedData }) {
  const { topRepo, topRepos, createdIn2026Count, maintainedCount, starterLabel } =
    data.repositories;

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-b from-[#161202] via-[#272005] to-[#0A0A0F] p-6 text-white">
      <div className="pointer-events-none -left-10 top-20 absolute h-52 w-52 rounded-full bg-[#FACC15]/20 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 pt-4"
      >
        <span className="inline-block rounded-full border border-[#FACC15]/40 bg-[#FACC15]/15 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#FACC15]">
          07 · Top Track &amp; Repos
        </span>
        <h2 className="mt-2 font-display text-2xl font-extrabold leading-tight">
          Your #1 Repo on Repeat.
        </h2>
      </motion.div>

      {/* Hero #1 Track Card */}
      {topRepo ? (
        <motion.div
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.14 }}
          className="relative z-10 rounded-3xl border-2 border-black bg-[#FACC15] p-4 text-black shadow-[5px_5px_0px_#000]"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-black/65">
                #1 MOST PLAYED REPOSITORY
              </div>
              <div className="truncate font-display text-2xl font-extrabold">
                {topRepo.name}
              </div>
              <div className="truncate font-mono text-[11px] text-black/70">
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

          <div className="mt-3 flex flex-wrap gap-2 font-mono text-[11px] font-bold">
            {topRepo.commits2026 > 0 && (
              <span className="rounded-lg bg-black px-2.5 py-1 text-[#FACC15]">
                {topRepo.commits2026} commits
              </span>
            )}
            <span className="inline-flex items-center gap-1 rounded-lg bg-black/10 px-2.5 py-1">
              <Star className="h-3 w-3" /> {topRepo.stars.toLocaleString()}
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg bg-black/10 px-2.5 py-1">
              <GitFork className="h-3 w-3" /> {topRepo.forks.toLocaleString()}
            </span>
          </div>
        </motion.div>
      ) : (
        <div className="relative z-10 rounded-3xl border border-white/15 bg-white/5 p-5 text-center text-sm text-white/75">
          No public repositories found for 2026.
        </div>
      )}

      {/* Tracklist #2-#5 */}
      <div className="relative z-10 space-y-2">
        <div className="font-mono text-[10px] uppercase tracking-wider text-white/55">
          Top 5 Rotation
        </div>
        {topRepos.slice(1, 5).map((repo, idx) => (
          <motion.div
            key={repo.nameWithOwner}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25 + idx * 0.07 }}
            className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="font-mono text-xs font-bold text-[#FACC15]">
                0{idx + 2}
              </span>
              <div className="min-w-0">
                <div className="truncate text-sm font-bold text-white">
                  {repo.name}
                </div>
                <div className="truncate font-mono text-[10px] text-white/55">
                  {repo.primaryLanguage || "Code"} · {repo.stars} ★
                </div>
              </div>
            </div>
            <span className="shrink-0 font-mono text-xs font-semibold text-white/80">
              {repo.commits2026 > 0 ? `${repo.commits2026} commits` : "Active"}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Starter vs Finisher pill */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
        className="relative z-10 flex items-center justify-between rounded-2xl border border-white/15 bg-white/10 px-4 py-3"
      >
        <div className="flex items-center gap-2.5">
          <Rocket className="h-4 w-4 text-[#B9FF66]" />
          <div>
            <div className="font-mono text-[10px] uppercase text-white/60">
              {starterLabel}
            </div>
            <div className="text-xs font-bold">
              {createdIn2026Count} new repos birthed · {maintainedCount} maintained
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

