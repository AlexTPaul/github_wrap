"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Download, Share2, RotateCcw, Check } from "lucide-react";
import { downloadElementAsPng } from "@/lib/wrapped/exportPng";
import type { WrappedData } from "@/types/wrapped";

interface Slide10SummaryProps {
  data: WrappedData;
  onReplay: () => void;
}

const MATRIX_COLUMNS = 24;

export function Slide10Summary({ data, onReplay }: Slide10SummaryProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  const avatarSrc = data.profile.avatarDataUrl || data.profile.avatarUrl;
  const [c1, c2, c3] = data.aura.colors;

  useEffect(() => {
    confetti({
      particleCount: 60,
      spread: 72,
      origin: { y: 0.72 },
      colors: [c1, c2, c3, "#B9FF66"],
    });
  }, [c1, c2, c3]);

  const handleDownload = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setSaving(true);
    const ok = await downloadElementAsPng(
      cardRef.current,
      `${data.profile.username}-github-wrapped-2026`,
    );
    setSaving(false);
    if (ok) {
      setSaved(true);
      setTimeout(() => setSaved(false), 2200);
    }
  };

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const demoQuery = data.dataSource === "demo" ? "?demo=1" : "";
    const shareUrl = `${window.location.origin}/u/${encodeURIComponent(data.profile.username)}${demoQuery}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `${data.profile.name}'s 2026 GitHub Wrapped`,
          text: `I'm ${data.personality.emoji} ${data.personality.title} with ${data.totals.totalContributions.toLocaleString()} contributions in 2026!`,
          url: shareUrl,
        });
        return;
      } catch {
        // Fall through to clipboard copy if share sheet is dismissed or unsupported
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard errors
    }
  };

  const recentWeeks = data.calendar.weeks.slice(-MATRIX_COLUMNS);
  const emptyWeek = {
    days: Array.from({ length: 7 }, () => ({ date: "", count: 0, level: 0 })),
  };
  const matrixWeeks = [
    ...Array.from(
      { length: Math.max(0, MATRIX_COLUMNS - recentWeeks.length) },
      () => emptyWeek,
    ),
    ...recentWeeks,
  ];

  const topLangs = data.languages.slice(0, 4);
  const topRepos = data.repositories.topRepos.slice(0, 4);

  return (
    <div className="no-scrollbar flex h-full w-full flex-col overflow-y-auto bg-[#07070B] text-white">
      {/* Exportable Iconic Summary Poster */}
      <div
        ref={cardRef}
        style={{
          background: `radial-gradient(circle at 88% 12%, ${c2}55 0%, transparent 45%), radial-gradient(circle at 12% 40%, ${c1}45 0%, transparent 50%), linear-gradient(175deg, #110F1D 0%, #09090F 100%)`,
        }}
        className="relative flex flex-1 flex-col justify-between overflow-hidden px-5 pb-3 pt-6 text-white"
      >
        {/* Catchy Spotify-style diagonal ribbon vector */}
        <svg
          viewBox="0 0 400 720"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <path
            d="M -30 90 C 120 20, 260 150, 430 40 L 430 165 C 260 270, 120 140, -30 210 Z"
            fill={c1}
            opacity="0.16"
          />
          <circle cx="340" cy="430" r="140" fill={c3} opacity="0.09" />
        </svg>
        <div className="noise-overlay pointer-events-none absolute inset-0" />

        {/* Identity Hero Header */}
        <div className="relative z-10 flex items-center justify-between gap-2 pt-1">
          <div className="flex min-w-0 items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={avatarSrc}
              alt={data.profile.username}
              className="h-10 w-10 shrink-0 rounded-2xl border-2 border-white object-cover shadow-lg"
            />
            <div className="min-w-0">
              <div className="truncate font-display text-base font-extrabold leading-tight">
                {data.profile.name}
              </div>
              <div className="truncate font-mono text-[10px] font-semibold text-white/70">
                @{data.profile.username}
              </div>
            </div>
          </div>

          <span className="shrink-0 rounded-full bg-[#B9FF66] px-2.5 py-1 font-mono text-[10px] font-extrabold tracking-wider text-black">
            2026 WRAPPED
          </span>
        </div>

        {/* Centerpiece: Generative Matrix Album Cover */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative z-10 my-2 rounded-2xl border border-white/15 bg-[#0B0C13]/90 p-3 shadow-2xl"
        >
          <div className="mb-2 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="truncate font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-white/55">
                {data.aura.title}
              </div>
              <div className="truncate font-display text-base font-extrabold tracking-tight text-white">
                {data.album.title}
              </div>
            </div>
            <div className="flex shrink-0 -space-x-1">
              {data.aura.colors.map((col, idx) => (
                <span
                  key={`${col}-${idx}`}
                  style={{ backgroundColor: col }}
                  className="h-4 w-4 rounded-full border border-black"
                />
              ))}
            </div>
          </div>

          <div
            style={{ gridTemplateColumns: `repeat(${MATRIX_COLUMNS}, minmax(0, 1fr))` }}
            className="grid gap-[3px] rounded-xl bg-black/70 p-2"
          >
            {Array.from({ length: 7 }).map((_, rowIdx) =>
              matrixWeeks.map((week, colIdx) => {
                const day = week.days[rowIdx];
                const level = day?.level ?? 0;
                const bg =
                  level === 0
                    ? "rgba(255,255,255,0.06)"
                    : level === 1
                      ? `${c1}88`
                      : level === 2
                        ? c1
                        : level === 3
                          ? c2
                          : "#B9FF66";
                return (
                  <span
                    key={`${colIdx}-${rowIdx}`}
                    style={{ backgroundColor: bg }}
                    className="aspect-square w-full rounded-[2px]"
                  />
                );
              }),
            )}
          </div>
        </motion.div>

        {/* Spotify-Classic Two-Column Top Lists (Languages | Repos) */}
        <div className="relative z-10 grid grid-cols-2 gap-4 px-0.5 py-1">
          <div className="min-w-0">
            <div className="mb-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#00F5D4]">
              Top Languages
            </div>
            <div className="space-y-1">
              {topLangs.length > 0 ? (
                topLangs.map((lang, i) => (
                  <div key={lang.name} className="flex items-center gap-1.5">
                    <span className="font-mono text-[10px] font-bold text-white/45">
                      {i + 1}
                    </span>
                    <span
                      style={{ backgroundColor: lang.color }}
                      className="h-2 w-2 shrink-0 rounded-full"
                    />
                    <span className="truncate font-display text-xs font-bold text-white">
                      {lang.name}
                    </span>
                  </div>
                ))
              ) : (
                <div className="font-mono text-[11px] text-white/55">Polyglot</div>
              )}
            </div>
          </div>

          <div className="min-w-0">
            <div className="mb-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#FACC15]">
              Top Repos
            </div>
            <div className="space-y-1">
              {topRepos.length > 0 ? (
                topRepos.map((repo, i) => (
                  <div key={repo.nameWithOwner} className="flex items-center gap-1.5">
                    <span className="font-mono text-[10px] font-bold text-white/45">
                      {i + 1}
                    </span>
                    <span className="truncate font-display text-xs font-bold text-white">
                      {repo.name}
                    </span>
                  </div>
                ))
              ) : (
                <div className="font-mono text-[11px] text-white/55">—</div>
              )}
            </div>
          </div>
        </div>

        {/* High-Contrast Acid Lime Hero Stats & Personality Strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="relative z-10 mt-1 rounded-2xl bg-[#B9FF66] p-3 text-black shadow-xl"
        >
          <div className="grid grid-cols-3 divide-x divide-black/15 text-center">
            <div className="px-1">
              <div className="font-display text-xl font-extrabold leading-none">
                {data.totals.totalContributions.toLocaleString()}
              </div>
              <div className="mt-0.5 font-mono text-[9px] font-extrabold uppercase tracking-wider text-black/65">
                Contribs
              </div>
            </div>
            <div className="px-1">
              <div className="font-display text-xl font-extrabold leading-none">
                {data.calendar.longestStreak.count}d
              </div>
              <div className="mt-0.5 font-mono text-[9px] font-extrabold uppercase tracking-wider text-black/65">
                Streak
              </div>
            </div>
            <div className="px-1">
              <div className="font-display text-xl font-extrabold leading-none">
                {data.calendar.mvpMonth.month}
              </div>
              <div className="mt-0.5 font-mono text-[9px] font-extrabold uppercase tracking-wider text-black/65">
                MVP Month
              </div>
            </div>
          </div>

          <div className="mt-2.5 flex items-center justify-between border-t border-black/15 pt-2">
            <span className="truncate font-display text-xs font-extrabold">
              {data.personality.emoji} {data.personality.title}
            </span>
            <span className="shrink-0 font-mono text-[9px] font-extrabold uppercase tracking-widest text-black/65">
              GITHUB &apos;26
            </span>
          </div>
        </motion.div>
      </div>

      {/* Action Bar Outside Export Region */}
      <div className="relative z-10 grid shrink-0 grid-cols-5 gap-2 bg-[#07070B] px-5 pb-4 pt-2">
        <button
          type="button"
          onClick={handleDownload}
          disabled={saving}
          className="col-span-2 flex items-center justify-center gap-1.5 rounded-xl bg-[#B9FF66] px-3 py-2.5 font-mono text-xs font-extrabold text-black shadow-lg transition hover:brightness-105"
        >
          {saved ? (
            <Check className="h-3.5 w-3.5" />
          ) : (
            <Download className="h-3.5 w-3.5" />
          )}
          {saved ? "Saved!" : saving ? "..." : "Save PNG"}
        </button>

        <button
          type="button"
          onClick={handleShare}
          className="col-span-2 flex items-center justify-center gap-1.5 rounded-xl bg-white px-3 py-2.5 font-mono text-xs font-extrabold text-black shadow-lg transition hover:bg-white/90"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-green-600" />
          ) : (
            <Share2 className="h-3.5 w-3.5" />
          )}
          {copied ? "Copied!" : "Share"}
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onReplay();
          }}
          aria-label="Replay Wrapped"
          className="col-span-1 flex items-center justify-center rounded-xl border border-white/20 bg-white/10 py-2.5 text-white transition hover:bg-white/20"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
