"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { WrappedData } from "@/types/wrapped";

export function Slide01Intro({ data }: { data: WrappedData }) {
  const avatarSrc = data.profile.avatarDataUrl || data.profile.avatarUrl;
  const displayName =
    data.profile.name &&
    data.profile.name.toLowerCase() !== data.profile.username.toLowerCase()
      ? data.profile.name
      : `@${data.profile.username}`;

  return (
    <div className="no-scrollbar relative flex h-full w-full flex-col justify-between overflow-y-auto bg-[#090910] p-5 text-white sm:p-6">
      {/* Bold Spotify-Maximalist Layered SVG Ribbons */}
      <svg
        viewBox="0 0 400 720"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="s1RibbonA" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FF2E93" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
          <linearGradient id="s1RibbonB" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#00F5D4" />
            <stop offset="100%" stopColor="#B9FF66" />
          </linearGradient>
        </defs>
        <path
          d="M -40 120 C 120 40, 260 220, 440 80 L 440 310 C 260 440, 120 260, -40 350 Z"
          fill="url(#s1RibbonA)"
          opacity="0.92"
        />
        <path
          d="M -40 500 C 110 430, 270 590, 440 460 L 440 740 L -40 740 Z"
          fill="#1B1438"
        />
        <path
          d="M 180 -20 C 250 110, 340 90, 440 160 L 440 -20 Z"
          fill="url(#s1RibbonB)"
          opacity="0.9"
        />
      </svg>
      <div className="noise-overlay pointer-events-none absolute inset-0" />

      {/* Repeating subtle kinetic watermark behind */}
      <div className="pointer-events-none absolute -right-4 top-28 select-none font-display text-[110px] font-extrabold leading-none tracking-tighter text-white/[0.06]">
        &apos;26
      </div>

      {/* Editorial Top Bar */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative z-10 flex items-center justify-between pt-5"
      >
        <div className="flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.png"
            alt="GitHub Wrapped"
            width={20}
            height={20}
            className="h-5 w-5 rounded-[5px] shadow-sm"
          />
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-white/90">
            GitHub // Wrapped
          </span>
        </div>
        <span className="rounded-full bg-black/60 px-2.5 py-1 font-mono text-[10px] font-extrabold tracking-wider text-[#B9FF66]">
          2026
        </span>
      </motion.div>

      {/* Main Editorial Poster Stack */}
      <div className="relative z-10 my-auto flex flex-col items-start">
        {/* Framed Portrait Card (no personality spoiler!) */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0, rotate: -6 }}
          animate={{ scale: 1, opacity: 1, rotate: -3 }}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
          className="mb-5 flex items-center gap-3.5 rounded-2xl border-2 border-black bg-white p-2.5 pr-4 text-black shadow-[6px_6px_0px_#000]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={avatarSrc}
            alt={data.profile.username}
            className="h-14 w-14 rounded-xl object-cover"
          />
          <div className="min-w-0">
            <div className="truncate font-display text-sm font-extrabold leading-tight">
              {displayName}
            </div>
            <div className="truncate font-mono text-[11px] font-bold text-black/60">
              @{data.profile.username}
            </div>
          </div>
        </motion.div>

        {/* Monumental Wrapped Display Type */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.14, duration: 0.45 }}
          className="w-full"
        >
          <div className="font-display text-[68px] font-extrabold leading-[0.86] tracking-[-0.04em] text-[#B9FF66] drop-shadow-[0_6px_0_rgba(0,0,0,0.6)] sm:text-[78px]">
            2026
          </div>
          <h1 className="mt-1 font-display text-[44px] font-extrabold leading-[0.9] tracking-[-0.03em] text-white sm:text-[50px]">
            UNWRAPPED.
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28 }}
          className="mt-4 max-w-[280px] text-sm font-medium leading-relaxed text-white/90"
        >
          Every commit, late-night sprint, and shipped repository from your
          2026—remixed.
        </motion.p>
      </div>

      {/* Sleek Editorial Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="relative z-10 flex items-center justify-between border-t border-white/15 pt-3.5"
      >
        <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-white/75">
          {data.profile.publicRepos} repos ·{" "}
          {data.profile.followers.toLocaleString()} followers
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#B9FF66] px-3.5 py-1.5 font-mono text-[11px] font-extrabold uppercase tracking-wider text-black">
          Start <ArrowRight className="h-3.5 w-3.5" />
        </div>
      </motion.div>
    </div>
  );
}
