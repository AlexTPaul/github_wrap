"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, Github, Sparkles } from "lucide-react";
import { validateGithubUsername } from "@/lib/wrapped/calculators";

const SAMPLE_PROFILES = [
  {
    username: "maya-builds",
    label: "🌙 Night Owl",
    accent: "bg-[#B9FF66] text-black",
  },
  {
    username: "alex-oss",
    label: "🚀 OSS Explorer",
    accent: "bg-[#00F5D4] text-black",
  },
  {
    username: "sam-weekends",
    label: "⚡ Weekend Warrior",
    accent: "bg-[#FF2E93] text-white",
  },
];

const ARCHETYPE_PREVIEW = [
  { emoji: "🌙", title: "The Night Owl", desc: "Most active after midnight" },
  { emoji: "🔥", title: "The Consistent Builder", desc: "Unstoppable daily green squares" },
  { emoji: "🚀", title: "The Open Source Explorer", desc: "Ships across shared repos" },
  { emoji: "🏗️", title: "The Project Architect", desc: "Turns blank repos into products" },
  { emoji: "⚡", title: "The Weekend Warrior", desc: "Powers through Sat & Sun" },
];

export default function HomePage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = username.trim().replace(/^@/, "");
    if (!validateGithubUsername(cleaned)) {
      setError("Enter a valid GitHub handle (1–39 chars, letters/numbers/hyphens).");
      return;
    }
    setError(null);
    router.push(`/u/${encodeURIComponent(cleaned)}`);
  };

  return (
    <main className="wrapped-grid-bg relative flex min-h-[100dvh] flex-col justify-between overflow-hidden bg-obsidian px-4 py-8 text-white sm:px-8">
      {/* Ambient Maximalist Blobs */}
      <div className="pointer-events-none -left-24 -top-24 absolute h-96 w-96 rounded-full bg-[#FF2E93]/25 blur-[140px]" />
      <div className="pointer-events-none -right-24 top-1/3 absolute h-96 w-96 rounded-full bg-[#B9FF66]/20 blur-[140px]" />
      <div className="pointer-events-none bottom-0 left-1/3 absolute h-80 w-80 rounded-full bg-[#00F5D4]/15 blur-[140px]" />

      {/* Top Nav */}
      <nav className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 backdrop-blur-md">
          <Github className="h-4 w-4 text-[#B9FF66]" />
          <span className="font-mono text-xs font-bold tracking-wider">
            GITHUB WRAPPED
          </span>
        </div>
        <span className="rounded-full border border-black bg-[#B9FF66] px-3 py-1 font-mono text-xs font-extrabold text-black shadow-[3px_3px_0px_#000]">
          2026 EDITION
        </span>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 mx-auto my-auto flex w-full max-w-3xl flex-col items-center py-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 font-mono text-xs font-semibold text-[#00F5D4] backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5" />
          No sign-in required · Just enter any GitHub username
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="font-display text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-7xl"
        >
          Your Year in Code,
          <span className="mt-1 block bg-gradient-to-r from-[#B9FF66] via-[#00F5D4] to-[#FF2E93] bg-clip-text text-transparent">
            Spotify-Wrapped.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.16 }}
          className="mt-5 max-w-xl text-base text-white/75 sm:text-lg"
        >
          Turn your 2026 commits, late-night bursts, Touch-Grass breaks, and top
          languages into a 10-slide interactive story + collectible{" "}
          <span className="font-semibold text-white">Developer Personality</span>{" "}
          card.
        </motion.p>

        {/* Username Input Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.22 }}
          className="mt-8 w-full max-w-lg"
        >
          <div className="flex flex-col gap-3 rounded-3xl border-2 border-white/20 bg-[#14141F]/90 p-2.5 shadow-[0_20px_60px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:flex-row">
            <div className="flex flex-1 items-center gap-2 rounded-2xl bg-black/40 px-4 py-3">
              <span className="font-mono text-base font-bold text-[#B9FF66]">
                @
              </span>
              <input
                type="text"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="Enter GitHub username (e.g. torvalds)"
                aria-label="GitHub username"
                autoComplete="off"
                className="w-full bg-transparent font-mono text-sm text-white placeholder:text-white/40 focus:outline-none sm:text-base"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-black bg-[#B9FF66] px-6 py-3.5 font-display text-base font-extrabold text-black shadow-[4px_4px_0px_#000] transition hover:translate-y-[-1px] hover:brightness-105 active:translate-y-[1px]"
            >
              Unwrap 2026
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          {error && (
            <p className="mt-2.5 font-mono text-xs text-[#FF2E93]">{error}</p>
          )}
        </motion.form>

        {/* Instant Sample Decks */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.32 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-2"
        >
          <span className="font-mono text-xs text-white/55">
            Instant sample decks:
          </span>
          {SAMPLE_PROFILES.map((sample) => (
            <button
              key={sample.username}
              type="button"
              onClick={() =>
                router.push(`/u/${encodeURIComponent(sample.username)}?demo=1`)
              }
              className={`rounded-full border border-black px-3 py-1 font-mono text-xs font-bold shadow-[2px_2px_0px_#000] transition hover:scale-105 ${sample.accent}`}
            >
              {sample.label}
            </button>
          ))}
        </motion.div>
      </section>

      {/* Personality Preview Strip */}
      <section className="relative z-10 mx-auto w-full max-w-5xl pb-2">
        <div className="mb-3 text-center font-mono text-[11px] uppercase tracking-widest text-white/50">
          Which Developer Personality will you unlock?
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
          {ARCHETYPE_PREVIEW.map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-3 backdrop-blur-sm"
            >
              <div className="text-xl">{card.emoji}</div>
              <div className="mt-1 font-display text-xs font-extrabold text-white">
                {card.title}
              </div>
              <div className="mt-0.5 text-[11px] text-white/60">
                {card.desc}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
