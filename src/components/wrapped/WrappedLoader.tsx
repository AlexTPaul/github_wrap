"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { AlertTriangle, ArrowLeft, RefreshCw } from "lucide-react";
import type { WrappedData } from "@/types/wrapped";
import { StoryPlayer } from "./StoryPlayer";

const LOADING_MESSAGES = [
  "Scanning your 2026 commit timeline...",
  "Counting streaks & Touch-Grass breaks...",
  "Measuring your midnight coding energy...",
  "Ranking your top language genres...",
  "Minting your Developer Personality card...",
];

interface WrappedLoaderProps {
  username: string;
  isDemo?: boolean;
}

export function WrappedLoader({ username, isDemo = false }: WrappedLoaderProps) {
  const [data, setData] = useState<WrappedData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [msgIndex, setMsgIndex] = useState(0);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let cancelled = false;
    setError(null);
    setData(null);

    const url = `/api/wrapped/${encodeURIComponent(username)}${isDemo ? "?demo=1" : ""}`;
    fetch(url)
      .then(async (res) => {
        const body = await res.json();
        if (!res.ok) {
          throw new Error(body?.error || `Request failed (${res.status})`);
        }
        return body as WrappedData;
      })
      .then((payload) => {
        if (!cancelled) setData(payload);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Could not load GitHub Wrapped.",
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [username, isDemo, attempt]);

  if (data) {
    return <StoryPlayer data={data} />;
  }

  if (error) {
    return (
      <div className="wrapped-grid-bg flex min-h-[100dvh] flex-col items-center justify-center bg-obsidian px-4 text-center text-white">
        <div className="w-full max-w-md rounded-3xl border-2 border-[#FF2E93] bg-[#14111D] p-7 shadow-[8px_8px_0px_#FF2E93]">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FF2E93]/20 text-[#FF2E93]">
            <AlertTriangle className="h-7 w-7" />
          </div>
          <h1 className="font-display text-2xl font-extrabold">
            Could not unwrap @{username}
          </h1>
          <p className="mt-2 text-sm text-white/75">{error}</p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setAttempt((a) => a + 1)}
              className="inline-flex items-center gap-2 rounded-xl border-2 border-black bg-[#B9FF66] px-4 py-2.5 font-mono text-xs font-extrabold text-black shadow-[3px_3px_0px_#000]"
            >
              <RefreshCw className="h-4 w-4" />
              Retry
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 font-mono text-xs font-bold text-white transition hover:bg-white/20"
            >
              <ArrowLeft className="h-4 w-4" />
              Back Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="wrapped-grid-bg relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden bg-obsidian px-4 text-center text-white">
      <div className="pointer-events-none absolute h-80 w-80 rounded-full bg-[#FF2E93]/25 blur-[130px]" />
      <div className="pointer-events-none absolute h-80 w-80 translate-x-24 rounded-full bg-[#B9FF66]/20 blur-[130px]" />

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
        className="mb-6 h-16 w-16 rounded-full border-4 border-white/15 border-t-[#B9FF66] border-r-[#FF2E93]"
      />

      <div className="rounded-full border border-white/15 bg-white/10 px-4 py-1.5 font-mono text-xs font-bold text-[#B9FF66]">
        @{username}
      </div>

      <h1 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">
        Unwrapping 2026
      </h1>

      <motion.p
        key={msgIndex}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-2 font-mono text-xs text-white/75"
      >
        {LOADING_MESSAGES[msgIndex]}
      </motion.p>
    </div>
  );
}
