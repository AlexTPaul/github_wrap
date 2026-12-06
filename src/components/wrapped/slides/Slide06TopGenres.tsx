"use client";

import { motion } from "framer-motion";
import type { WrappedData } from "@/types/wrapped";

export function Slide06TopGenres({ data }: { data: WrappedData }) {
  const langs = data.languages;
  const topLang = langs[0];

  return (
    <div className="no-scrollbar relative flex h-full w-full flex-col justify-between overflow-y-auto bg-[#0D0620] p-5 text-white sm:p-6">
      <svg
        viewBox="0 0 400 720"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <path
          d="M -20 140 C 140 70, 250 220, 420 120 L 420 0 L -20 0 Z"
          fill="#3A0CA3"
          opacity="0.55"
        />
        <circle cx="350" cy="600" r="150" fill="#4361EE" opacity="0.2" />
      </svg>
      <div className="noise-overlay pointer-events-none absolute inset-0" />

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 pt-5"
      >
        <div className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#B9FF66]">
          06 // Top Genres
        </div>
        <h2 className="mt-2 font-display text-3xl font-extrabold leading-[1.02] tracking-tight">
          {topLang ? (
            <>
              Your 2026 sounded like{" "}
              <span className="text-[#B9FF66]">{topLang.name}</span>.
            </>
          ) : (
            "Your Code Soundtrack."
          )}
        </h2>
        {topLang && (
          <p className="mt-1 font-mono text-xs text-white/75">
            {topLang.genreTag}
          </p>
        )}
      </motion.div>

      {/* Spotify-inspired Proportional Stacked Pill Bars */}
      <div className="relative z-10 my-2 space-y-2.5">
        {langs.length === 0 ? (
          <div className="rounded-2xl border border-white/15 bg-white/5 p-5 text-center text-sm text-white/75">
            No public language byte stats detected in owned non-fork repos.
          </div>
        ) : (
          langs.map((lang, idx) => (
            <motion.div
              key={lang.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.14 + idx * 0.08 }}
              className="space-y-1.5"
            >
              <div className="flex items-baseline justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-white/45">
                    0{idx + 1}
                  </span>
                  <span className="font-display text-lg font-extrabold tracking-tight text-white">
                    {lang.name}
                  </span>
                </div>
                <span className="font-mono text-sm font-extrabold text-[#B9FF66]">
                  {lang.percentage}%
                </span>
              </div>

              <div className="h-3.5 w-full overflow-hidden rounded-full bg-white/10 p-0.5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.max(lang.percentage, 8)}%` }}
                  transition={{ delay: 0.22 + idx * 0.08, duration: 0.65 }}
                  style={{ backgroundColor: lang.color }}
                  className="h-full rounded-full shadow-sm"
                />
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Clean Footer Strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.55 }}
        className="relative z-10 flex items-center justify-between border-t border-white/15 pt-3 font-mono text-[11px] text-white/80"
      >
        <span>
          {langs.length >= 4
            ? `Polyglot across ${langs.length} languages`
            : langs.length > 0
              ? `Lead genre: ${langs[0].name}`
              : "Stealth polyglot"}
        </span>
        <span className="rounded-full bg-[#B9FF66] px-2.5 py-0.5 font-extrabold text-black">
          BY CODE BYTES
        </span>
      </motion.div>
    </div>
  );
}
