"use client";

import { motion } from "framer-motion";
import type { WrappedData } from "@/types/wrapped";

export function Slide06TopGenres({ data }: { data: WrappedData }) {
  const langs = data.languages;
  const topLang = langs[0];

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#120621] via-[#3A0CA3] to-[#4361EE] p-6 text-white">
      <div className="halftone-overlay pointer-events-none absolute inset-0 opacity-30" />

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 pt-4"
      >
        <span className="inline-block rounded-full border border-white/25 bg-black/30 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#B9FF66]">
          06 · Top Genres
        </span>
        <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight">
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
          <p className="mt-1 font-mono text-xs text-white/80">
            Vibe: {topLang.genreTag}
          </p>
        )}
      </motion.div>

      {/* Stacked Spotify-style Language Bars */}
      <div className="relative z-10 my-auto space-y-3">
        {langs.length === 0 ? (
          <div className="rounded-2xl border border-white/20 bg-black/30 p-5 text-center text-sm text-white/80">
            No public language byte stats detected in owned non-fork repos.
          </div>
        ) : (
          langs.map((lang, idx) => (
            <motion.div
              key={lang.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.14 + idx * 0.09 }}
              className="rounded-2xl border border-white/15 bg-black/35 p-3 backdrop-blur-md"
            >
              <div className="mb-1.5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-white/50">
                    0{idx + 1}
                  </span>
                  <span
                    className="h-3 w-3 rounded-full border border-white/50"
                    style={{ backgroundColor: lang.color }}
                  />
                  <span className="font-display text-base font-bold">
                    {lang.name}
                  </span>
                </div>
                <span className="font-mono text-sm font-extrabold text-[#B9FF66]">
                  {lang.percentage}%
                </span>
              </div>

              <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/15">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.max(lang.percentage, 6)}%` }}
                  transition={{ delay: 0.25 + idx * 0.09, duration: 0.65 }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: lang.color }}
                />
              </div>
              <div className="mt-1 font-mono text-[10px] text-white/60">
                {lang.genreTag}
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Bottom Summary Strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.65 }}
        className="relative z-10 rounded-2xl border border-black bg-[#B9FF66] px-4 py-3 text-center font-mono text-xs font-bold text-black shadow-[4px_4px_0px_#000]"
      >
        {langs.length >= 4
          ? `Multi-genre polyglot across ${langs.length} primary languages`
          : langs.length > 0
            ? `Locked into ${langs[0].name} (${langs[0].percentage}% share)`
            : "Polyglot energy in stealth mode"}
      </motion.div>
    </div>
  );
}

