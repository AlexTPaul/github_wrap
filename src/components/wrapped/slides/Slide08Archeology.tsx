"use client";

import { motion } from "framer-motion";
import { Terminal, Flame } from "lucide-react";
import type { WrappedData } from "@/types/wrapped";

export function Slide08Archeology({ data }: { data: WrappedData }) {
  const {
    sampledCommitCount,
    totalAdditions,
    totalDeletions,
    biggestCommit,
    shortestCommit,
    fixCount,
    wipCount,
    emojiCount,
    topKeywords,
    chaosScore,
    chaosLabel,
  } = data.archeology;

  const hasLineCounts = totalAdditions > 0 || totalDeletions > 0;

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#190517] via-[#4A044E] to-[#BE185D] p-6 text-white">
      <div className="halftone-overlay pointer-events-none absolute inset-0 opacity-25" />

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 pt-4"
      >
        <span className="inline-block rounded-full border border-white/25 bg-black/35 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#F9A8D4]">
          08 · Commit Archeology
        </span>
        <h2 className="mt-2 font-display text-2xl font-extrabold leading-tight">
          Inside your commit messages.
        </h2>
        <p className="font-mono text-[10px] text-white/70">
          {sampledCommitCount > 0
            ? `Sampled from ${sampledCommitCount} recent 2026 commits`
            : "Public commit metadata snapshot"}
        </p>
      </motion.div>

      {/* Code Balance +/- */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.14 }}
        className="relative z-10 rounded-3xl border border-white/20 bg-black/45 p-4 backdrop-blur-md"
      >
        <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase text-white/65">
          <span>Code Balance (Sampled)</span>
          <span>
            {totalDeletions > totalAdditions * 0.6 ? "🧹 Refactor Pro" : "🧱 Feature Builder"}
          </span>
        </div>

        {hasLineCounts ? (
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-[#1ED760]/15 p-3 text-center">
              <div className="font-mono text-[10px] text-[#B9FF66]">ADDED</div>
              <div className="font-display text-2xl font-extrabold text-[#B9FF66]">
                +{totalAdditions.toLocaleString()}
              </div>
            </div>
            <div className="rounded-2xl bg-[#FF2E93]/20 p-3 text-center">
              <div className="font-mono text-[10px] text-[#F9A8D4]">DELETED</div>
              <div className="font-display text-2xl font-extrabold text-[#F9A8D4]">
                -{totalDeletions.toLocaleString()}
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl bg-white/10 p-3 text-center font-mono text-xs text-white/80">
            {sampledCommitCount > 0
              ? `${sampledCommitCount} commits analyzed across your active repos`
              : "Add GITHUB_TOKEN for full line diff archeology"}
          </div>
        )}
      </motion.div>

      {/* Commit Highlights: Biggest + Shortest */}
      <div className="relative z-10 space-y-2.5">
        {biggestCommit && (
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.24 }}
            className="rounded-2xl border border-white/15 bg-black/40 p-3"
          >
            <div className="flex items-center justify-between font-mono text-[10px] text-[#FDE047]">
              <span>🗿 THE MONOLITH COMMIT</span>
              <span>
                +{biggestCommit.additions} / -{biggestCommit.deletions}
              </span>
            </div>
            <div className="mt-1 truncate font-mono text-xs font-bold text-white">
              &ldquo;{biggestCommit.message}&rdquo;
            </div>
          </motion.div>
        )}

        {shortestCommit && (
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.32 }}
            className="rounded-2xl border border-white/15 bg-black/40 p-3"
          >
            <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#00F5D4]">
              <Terminal className="h-3 w-3" />
              SHORTEST COMMIT MESSAGE
            </div>
            <div className="mt-1 truncate font-mono text-sm font-bold text-white">
              &ldquo;{shortestCommit.message}&rdquo;
            </div>
          </motion.div>
        )}

        {/* Word badges */}
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[11px]">
            🔧 &ldquo;fix&rdquo; × {fixCount}
          </span>
          <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[11px]">
            🚧 &ldquo;wip&rdquo; × {wipCount}
          </span>
          <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[11px]">
            ✨ {emojiCount} emojis
          </span>
          {topKeywords.slice(0, 2).map((kw) => (
            <span
              key={kw.word}
              className="rounded-full border border-[#B9FF66]/40 bg-[#B9FF66]/15 px-3 py-1 font-mono text-[11px] text-[#B9FF66]"
            >
              #{kw.word} ({kw.count})
            </span>
          ))}
        </div>
      </div>

      {/* Chaos Score Meter */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        className="relative z-10 rounded-2xl border-2 border-black bg-[#B9FF66] p-3.5 text-black shadow-[4px_4px_0px_#000]"
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 font-mono text-[11px] font-extrabold uppercase">
            <Flame className="h-3.5 w-3.5" />
            2026 Chaos Meter: {chaosLabel}
          </span>
          <span className="font-display text-lg font-extrabold">
            {chaosScore}%
          </span>
        </div>
        <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-black/20">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${chaosScore}%` }}
            transition={{ delay: 0.55, duration: 0.7 }}
            className="h-full rounded-full bg-black"
          />
        </div>
      </motion.div>
    </div>
  );
}

