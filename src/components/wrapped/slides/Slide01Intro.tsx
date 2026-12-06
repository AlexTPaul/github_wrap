"use client";

import { motion } from "framer-motion";
import type { WrappedData } from "@/types/wrapped";

export function Slide01Intro({ data }: { data: WrappedData }) {
  const avatarSrc = data.profile.avatarDataUrl || data.profile.avatarUrl;

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0F0B29] via-[#2B1055] to-[#FF2E93] p-6 text-white">
      {/* Maximalist decorative geometry */}
      <div className="halftone-overlay pointer-events-none absolute inset-0 opacity-40" />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none -right-14 -top-14 absolute h-48 w-48 rounded-full border-[14px] border-dashed border-[#B9FF66]/40"
      />
      <div className="pointer-events-none -left-16 bottom-16 absolute h-52 w-52 rounded-full bg-[#00F5D4]/20 blur-3xl" />

      {/* Top tag */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 flex items-center justify-between pt-4"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-black bg-[#B9FF66] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-black shadow-[3px_3px_0px_#000]">
          ● Ready to Unwrap
        </span>
        <span className="rounded-full bg-white/15 px-3 py-1 font-mono text-[11px] font-semibold backdrop-blur-md">
          EDITION &apos;26
        </span>
      </motion.div>

      {/* Center Kinetic Splash */}
      <div className="relative z-10 my-auto flex flex-col items-center text-center">
        <motion.div
          initial={{ scale: 0.7, opacity: 0, rotate: -6 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 210, damping: 16 }}
          className="relative mb-5"
        >
          <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-[#B9FF66] via-[#00F5D4] to-[#FF2E93] opacity-90 blur-md" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={avatarSrc}
            alt={data.profile.username}
            className="relative h-24 w-24 rounded-full border-4 border-white object-cover shadow-2xl"
          />
          <span className="absolute -bottom-2 -right-2 rounded-full border-2 border-black bg-[#FACC15] px-2.5 py-0.5 font-mono text-xs font-bold text-black">
            {data.personality.emoji}
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="font-mono text-sm font-bold tracking-widest text-[#B9FF66]"
        >
          @{data.profile.username}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.25, duration: 0.5 }}
          className="mt-2 font-display text-5xl font-extrabold leading-[0.95] tracking-tight text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)]"
        >
          YOUR
          <span className="block bg-gradient-to-r from-[#B9FF66] via-[#00F5D4] to-[#FACC15] bg-clip-text text-transparent">
            2026
          </span>
          WRAPPED
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.42 }}
          className="mt-4 max-w-[270px] text-sm font-medium leading-relaxed text-white/85"
        >
          {data.profile.name}, let&apos;s rewind your commits, midnight streaks,
          favorite repos, and coding personality.
        </motion.p>
      </div>

      {/* Bottom cue */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
        className="relative z-10 flex items-center justify-between rounded-2xl border border-white/20 bg-black/35 px-4 py-3 backdrop-blur-md"
      >
        <div className="text-left">
          <div className="font-mono text-[10px] uppercase tracking-wider text-white/60">
            Track 01 / 10
          </div>
          <div className="text-xs font-semibold text-white">
            {data.profile.publicRepos} public repos · {data.profile.followers.toLocaleString()} followers
          </div>
        </div>
        <span className="rounded-xl bg-white px-3 py-1.5 font-mono text-xs font-bold text-black">
          Tap →
        </span>
      </motion.div>
    </div>
  );
}

