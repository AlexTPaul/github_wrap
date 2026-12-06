"use client";

import { motion } from "framer-motion";
import { Flame } from "lucide-react";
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
  const totalDiff = Math.max(totalAdditions + totalDeletions, 1);
  const addedPct = Math.round((totalAdditions / totalDiff) * 100);
  const topWord = topKeywords[0];

  // Pick a clean 3rd micro-stat without displaying noisy zeros
  const thirdStat =
    emojiCount > 0
      ? { label: "Emojis", value: String(emojiCount) }
      : wipCount > 0
        ? { label: '"wip"', value: `${wipCount}×` }
        : { label: "Sampled", value: String(sampledCommitCount) };

  return (
    <div className="no-scrollbar relative flex h-full w-full flex-col justify-between overflow-y-auto bg-gradient-to-b from-[#1A081E] via-[#130616] to-[#0A060E] p-5 text-white sm:p-6">
      {/* Subtle single ambient glow */}
      <div className="pointer-events-none -right-16 -top-12 absolute h-64 w-64 rounded-full bg-[#FF2E93]/20 blur-[90px]" />
      <div className="noise-overlay pointer-events-none absolute inset-0" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 pt-5"
      >
        <div className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF5DA2]">
          08 // Commit Archeology
        </div>
        <h2 className="mt-1.5 font-display text-3xl font-extrabold leading-[1.02] tracking-tight">
          Inside your commit history.
        </h2>
        <p className="mt-1 font-mono text-[11px] text-white/55">
          {sampledCommitCount > 0
            ? `${sampledCommitCount} recent 2026 commits analyzed`
            : "Public commit metadata snapshot"}
        </p>
      </motion.div>

      {/* Unified Code Balance Card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12 }}
        className="relative z-10 rounded-2xl border border-white/10 bg-white/[0.04] p-4"
      >
        {hasLineCounts ? (
          <>
            <div className="flex items-end justify-between gap-3">
              <div>
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-white/50">
                  Added
                </div>
                <div className="font-display text-2xl font-extrabold tracking-tight text-[#B9FF66] sm:text-[28px]">
                  +{totalAdditions.toLocaleString()}
                </div>
              </div>
              <div className="text-right">
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-white/50">
                  Deleted
                </div>
                <div className="font-display text-2xl font-extrabold tracking-tight text-[#FF5DA2] sm:text-[28px]">
                  -{totalDeletions.toLocaleString()}
                </div>
              </div>
            </div>

            <div className="mt-3 flex h-2 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${addedPct}%` }}
                transition={{ delay: 0.25, duration: 0.6 }}
                className="h-full bg-[#B9FF66]"
              />
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${100 - addedPct}%` }}
                transition={{ delay: 0.25, duration: 0.6 }}
                className="h-full bg-[#FF5DA2]"
              />
            </div>
          </>
        ) : (
          <div className="text-center font-mono text-xs text-white/70">
            {sampledCommitCount > 0
              ? `${sampledCommitCount} commits analyzed across active repos`
              : "No recent public commit payloads available"}
          </div>
        )}
      </motion.div>

      {/* Unified Commit Highlights (Monolith + Shortest) */}
      {(biggestCommit || shortestCommit) && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative z-10 divide-y divide-white/10 rounded-2xl border border-white/10 bg-black/40"
        >
          {biggestCommit && (
            <div className="px-4 py-3">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-white/50">
                <span>Biggest Commit</span>
                <span className="font-bold text-[#B9FF66]">
                  +{biggestCommit.additions.toLocaleString()} / -
                  {biggestCommit.deletions.toLocaleString()}
                </span>
              </div>
              <div className="mt-1 truncate font-mono text-xs font-semibold text-white">
                &ldquo;{biggestCommit.message}&rdquo;
              </div>
            </div>
          )}

          {shortestCommit && (
            <div className="px-4 py-3">
              <div className="font-mono text-[10px] uppercase tracking-wider text-white/50">
                Shortest Message
              </div>
              <div className="mt-1 truncate font-mono text-sm font-bold text-[#FF5DA2]">
                &ldquo;{shortestCommit.message}&rdquo;
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* Clean 3-Column Single-Row Stats */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.28 }}
        className="relative z-10 grid grid-cols-3 gap-2"
      >
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-center">
          <div className="font-display text-xl font-extrabold text-white">
            {fixCount}
          </div>
          <div className="font-mono text-[10px] text-white/55">&ldquo;fix&rdquo; commits</div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-center">
          <div className="truncate font-display text-xl font-extrabold text-[#B9FF66]">
            {topWord ? `#${topWord.word}` : "—"}
          </div>
          <div className="font-mono text-[10px] text-white/55">
            {topWord ? `used ${topWord.count}×` : "top word"}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-center">
          <div className="font-display text-xl font-extrabold text-[#FF5DA2]">
            {thirdStat.value}
          </div>
          <div className="font-mono text-[10px] text-white/55">{thirdStat.label}</div>
        </div>
      </motion.div>

      {/* Sleek Chaos Score Footer */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.36 }}
        className="relative z-10 rounded-2xl border border-white/10 bg-black/50 p-3.5"
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white/75">
            <Flame className="h-3.5 w-3.5 text-[#B9FF66]" />
            Chaos Meter · {chaosLabel}
          </span>
          <span className="rounded-full bg-[#B9FF66] px-2.5 py-0.5 font-mono text-xs font-extrabold text-black">
            {chaosScore}%
          </span>
        </div>
        <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${chaosScore}%` }}
            transition={{ delay: 0.45, duration: 0.65 }}
            className="h-full rounded-full bg-gradient-to-r from-[#B9FF66] to-[#FF2E93]"
          />
        </div>
      </motion.div>
    </div>
  );
}
