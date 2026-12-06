"use client";

import { motion } from "framer-motion";
import type { WrappedData } from "@/types/wrapped";

export function Slide09Personality({ data }: { data: WrappedData }) {
  const p = data.personality;

  const dnaCards = [
    { dim: "Clock", value: p.dna.clock.label, score: p.dna.clock.score },
    { dim: "Cadence", value: p.dna.cadence.label, score: p.dna.cadence.score },
    { dim: "Focus", value: p.dna.focus.label, score: p.dna.focus.score },
    { dim: "Stack", value: p.dna.stack.label, score: p.dna.stack.score },
  ];

  return (
    <div
      style={{
        background: `radial-gradient(circle at 50% 18%, ${p.gradient[2]}38 0%, transparent 55%), radial-gradient(circle at 12% 85%, ${p.gradient[1]}42 0%, transparent 50%), linear-gradient(170deg, #0D1017 0%, #090A0F 100%)`,
      }}
      className="no-scrollbar relative flex h-full w-full flex-col justify-between overflow-y-auto p-5 text-white sm:p-6"
    >
      <div className="noise-overlay pointer-events-none absolute inset-0" />

      {/* Editorial Top Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 pt-5"
      >
        <div
          style={{ color: p.accentColor }}
          className="font-mono text-[11px] font-bold uppercase tracking-[0.18em]"
        >
          09 // Dev Personality
        </div>
      </motion.div>

      {/* Unboxed Hero Archetype Crest */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 190 }}
        className="relative z-10 my-auto flex flex-col items-center py-2 text-center"
      >
        <div className="relative mb-3 flex items-center justify-center">
          <div
            style={{ backgroundColor: p.accentColor }}
            className="absolute h-20 w-20 rounded-full opacity-25 blur-xl"
          />
          <div
            style={{ borderColor: `${p.accentColor}88` }}
            className="relative flex h-[74px] w-[74px] items-center justify-center rounded-full border-2 bg-[#121621] text-4xl shadow-2xl"
          >
            {p.emoji}
          </div>
        </div>

        <span
          style={{ backgroundColor: p.accentColor }}
          className="rounded-full px-3 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-widest text-black"
        >
          {p.badge}
        </span>

        <h2 className="mt-2 font-display text-3xl font-extrabold leading-[1.02] tracking-tight text-white">
          {p.title}
        </h2>

        <p className="mt-1.5 max-w-[270px] text-xs leading-relaxed text-white/70">
          &ldquo;{p.tagline}&rdquo;
        </p>
      </motion.div>

      {/* 2x2 Dev DNA Bento Matrix */}
      <div className="relative z-10 grid grid-cols-2 gap-2.5 pb-2">
        {dnaCards.map((item, idx) => (
          <div
            key={item.dim}
            className="rounded-2xl border border-white/10 bg-white/[0.04] px-3.5 py-3"
          >
            <div className="font-mono text-[9px] font-bold uppercase tracking-wider text-white/45">
              {item.dim}
            </div>
            <div className="mt-0.5 truncate font-display text-xs font-extrabold text-white sm:text-[13px]">
              {item.value}
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(96, Math.max(14, item.score))}%` }}
                transition={{ delay: 0.2 + idx * 0.07, duration: 0.55 }}
                style={{ backgroundColor: p.accentColor }}
                className="h-full rounded-full"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
