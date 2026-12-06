"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Download, Check } from "lucide-react";
import { downloadElementAsPng } from "@/lib/wrapped/exportPng";
import type { WrappedData } from "@/types/wrapped";

export function Slide09Personality({ data }: { data: WrappedData }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const p = data.personality;
  const avatarSrc = data.profile.avatarDataUrl || data.profile.avatarUrl;

  const handleSave = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setSaving(true);
    const ok = await downloadElementAsPng(
      cardRef.current,
      `${data.profile.username}-personality-2026`,
    );
    setSaving(false);
    if (ok) {
      setSaved(true);
      setTimeout(() => setSaved(false), 2200);
    }
  };

  const axes = [p.dna.clock, p.dna.cadence, p.dna.focus, p.dna.stack];

  return (
    <div
      ref={cardRef}
      style={{
        background: `linear-gradient(145deg, ${p.gradient[0]} 0%, ${p.gradient[1]} 52%, ${p.gradient[2]} 100%)`,
      }}
      className="relative flex h-full w-full flex-col justify-between overflow-hidden p-5 text-white"
    >
      <div className="halftone-overlay pointer-events-none absolute inset-0 opacity-30" />

      {/* Top Strip */}
      <div className="relative z-10 flex items-center justify-between pt-4">
        <span className="rounded-full border border-white/30 bg-black/35 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider backdrop-blur-md">
          09 · Developer Personality
        </span>
        <div className="flex items-center gap-1.5 rounded-full bg-black/35 px-2.5 py-1 backdrop-blur-md">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={avatarSrc}
            alt={data.profile.username}
            className="h-4 w-4 rounded-full object-cover"
          />
          <span className="font-mono text-[10px] font-semibold">
            @{data.profile.username}
          </span>
        </div>
      </div>

      {/* Hero Collectible Archetype */}
      <motion.div
        initial={{ scale: 0.88, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 190 }}
        className="relative z-10 rounded-3xl border-2 border-white/35 bg-black/35 p-4 text-center backdrop-blur-xl"
      >
        <div className="mx-auto mb-2 flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-black bg-white/95 text-4xl shadow-[4px_4px_0px_#000]">
          {p.emoji}
        </div>
        <span
          style={{ backgroundColor: p.accentColor }}
          className="inline-block rounded-full border border-black px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-black"
        >
          {p.badge}
        </span>
        <h2 className="mt-1.5 font-display text-3xl font-extrabold leading-none">
          {p.title}
        </h2>
        <p className="mt-2 text-xs font-medium italic text-white/90">
          &ldquo;{p.tagline}&rdquo;
        </p>
      </motion.div>

      {/* 4-Axis Dev DNA */}
      <div className="relative z-10 space-y-2 rounded-2xl border border-white/20 bg-black/35 p-3.5 backdrop-blur-md">
        <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-white/70">
          Your 2026 Dev DNA
        </div>
        {axes.map((axis, idx) => (
          <div key={axis.left} className="space-y-1">
            <div className="flex justify-between font-mono text-[10px]">
              <span className="text-white/75">{axis.left}</span>
              <span className="font-bold text-white">{axis.label}</span>
              <span className="text-white/75">{axis.right}</span>
            </div>
            <div className="relative h-2 w-full rounded-full bg-white/15">
              <motion.div
                initial={{ left: "50%" }}
                animate={{ left: `calc(${Math.min(94, Math.max(6, axis.score))}% - 6px)` }}
                transition={{ delay: 0.25 + idx * 0.08, type: "spring" }}
                style={{ backgroundColor: p.accentColor }}
                className="absolute top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 border-black shadow"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Proof Receipts + Save Button */}
      <div className="relative z-10 space-y-2.5">
        <div className="flex flex-wrap justify-center gap-1.5">
          {p.receipts.map((r) => (
            <span
              key={r}
              className="rounded-full border border-white/25 bg-black/40 px-2.5 py-1 font-mono text-[10px] font-semibold text-white"
            >
              ✓ {r}
            </span>
          ))}
        </div>

        <button
          type="button"
          data-export-ignore="true"
          onClick={handleSave}
          disabled={saving}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-black bg-white px-4 py-2.5 font-mono text-xs font-extrabold text-black shadow-[4px_4px_0px_#000] transition hover:translate-y-[-1px] active:translate-y-[1px]"
        >
          {saved ? (
            <>
              <Check className="h-4 w-4 text-green-600" />
              Saved Personality Card!
            </>
          ) : (
            <>
              <Download className="h-4 w-4" />
              {saving ? "Rendering PNG..." : "Save Personality Card PNG"}
            </>
          )}
        </button>
      </div>
    </div>
  );
}

