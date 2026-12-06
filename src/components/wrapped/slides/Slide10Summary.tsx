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

export function Slide10Summary({ data, onReplay }: Slide10SummaryProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  const avatarSrc = data.profile.avatarDataUrl || data.profile.avatarUrl;
  const [c1, c2, c3] = data.aura.colors;

  useEffect(() => {
    confetti({
      particleCount: 55,
      spread: 68,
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

  const matrixWeeks = data.calendar.weeks.slice(-24);

  return (
    <div
      ref={cardRef}
      style={{
        background: `radial-gradient(circle at 18% 18%, ${c1}55, transparent 48%), radial-gradient(circle at 85% 32%, ${c2}55, transparent 52%), linear-gradient(170deg, #0D0D14 0%, #161326 60%, #09090D 100%)`,
      }}
      className="relative flex h-full w-full flex-col justify-between overflow-hidden p-5 text-white"
    >
      {/* Header */}
      <div className="relative z-10 flex items-center justify-between pt-4">
        <div className="flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={avatarSrc}
            alt={data.profile.username}
            className="h-9 w-9 rounded-full border-2 border-white object-cover"
          />
          <div>
            <div className="font-display text-sm font-extrabold leading-tight">
              {data.profile.name}
            </div>
            <div className="font-mono text-[10px] text-white/65">
              @{data.profile.username} · 2026 Wrapped
            </div>
          </div>
        </div>
        <span className="rounded-full border border-white/25 bg-white/10 px-2.5 py-1 font-mono text-[10px] font-bold">
          {data.personality.emoji} {data.personality.title.replace(/^The\s+/, "")}
        </span>
      </div>

      {/* Generative Contribution Album Cover + Aura */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 rounded-3xl border border-white/20 bg-black/50 p-3.5 backdrop-blur-xl"
      >
        <div className="mb-2 flex items-center justify-between">
          <div>
            <div className="font-mono text-[9px] uppercase tracking-widest text-white/55">
              2026 AURA: {data.aura.title}
            </div>
            <div className="font-display text-lg font-extrabold text-white">
              {data.album.title}
            </div>
          </div>
          <div className="flex -space-x-1">
            {data.aura.colors.map((col, idx) => (
              <span
                key={`${col}-${idx}`}
                style={{ backgroundColor: col }}
                className="h-4 w-4 rounded-full border border-black"
              />
            ))}
          </div>
        </div>

        {/* Mini Matrix Album Art */}
        <div className="grid grid-flow-col grid-rows-7 gap-[3px] rounded-xl bg-black/60 p-2.5">
          {matrixWeeks.map((week, wIdx) =>
            week.days.map((day, dIdx) => {
              const bg =
                day.level === 0
                  ? "rgba(255,255,255,0.08)"
                  : day.level === 1
                    ? `${c1}66`
                    : day.level === 2
                      ? c1
                      : day.level === 3
                        ? c2
                        : c3;
              return (
                <span
                  key={`${wIdx}-${dIdx}`}
                  style={{ backgroundColor: bg }}
                  className="h-2.5 w-full rounded-[2px]"
                />
              );
            }),
          )}
        </div>
      </motion.div>

      {/* Bento 4 Key Metrics */}
      <div className="relative z-10 grid grid-cols-2 gap-2.5">
        <div className="rounded-2xl border border-white/15 bg-white/10 p-3">
          <div className="font-mono text-[9px] uppercase text-white/60">
            Contributions
          </div>
          <div className="font-display text-2xl font-extrabold text-[#B9FF66]">
            {data.totals.totalContributions.toLocaleString()}
          </div>
        </div>
        <div className="rounded-2xl border border-white/15 bg-white/10 p-3">
          <div className="font-mono text-[9px] uppercase text-white/60">
            Longest Streak
          </div>
          <div className="font-display text-2xl font-extrabold text-[#00F5D4]">
            {data.calendar.longestStreak.count} days
          </div>
        </div>
        <div className="rounded-2xl border border-white/15 bg-white/10 p-3">
          <div className="font-mono text-[9px] uppercase text-white/60">
            Top Language
          </div>
          <div className="truncate font-display text-lg font-extrabold text-white">
            {data.languages[0]?.name || "Polyglot"}
          </div>
        </div>
        <div className="rounded-2xl border border-white/15 bg-white/10 p-3">
          <div className="font-mono text-[9px] uppercase text-white/60">
            Top Repo
          </div>
          <div className="truncate font-display text-lg font-extrabold text-[#FACC15]">
            {data.repositories.topRepo?.name || "—"}
          </div>
        </div>
      </div>

      {/* Footer Tracklist + Buttons */}
      <div className="relative z-10 space-y-2.5">
        <div className="flex items-center justify-between font-mono text-[10px] text-white/60">
          <span>github-wrapped-2026</span>
          <span>MVP Month: {data.calendar.mvpMonth.month}</span>
        </div>

        <div data-export-ignore="true" className="grid grid-cols-5 gap-2">
          <button
            type="button"
            onClick={handleDownload}
            disabled={saving}
            className="col-span-2 flex items-center justify-center gap-1.5 rounded-xl border-2 border-black bg-[#B9FF66] px-3 py-2.5 font-mono text-xs font-extrabold text-black shadow-[3px_3px_0px_#000] transition hover:brightness-105"
          >
            {saved ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <Download className="h-3.5 w-3.5" />
            )}
            {saved ? "Saved!" : saving ? "..." : "PNG"}
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="col-span-2 flex items-center justify-center gap-1.5 rounded-xl border-2 border-black bg-white px-3 py-2.5 font-mono text-xs font-extrabold text-black shadow-[3px_3px_0px_#000] transition hover:bg-white/90"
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
            className="col-span-1 flex items-center justify-center rounded-xl border border-white/25 bg-white/10 py-2.5 text-white transition hover:bg-white/20"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
