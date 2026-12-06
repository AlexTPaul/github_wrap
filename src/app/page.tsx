"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, Github, Loader2 } from "lucide-react";
import { validateGithubUsername } from "@/lib/wrapped/calculators";

interface UserPreview {
  username: string;
  name: string;
  avatarUrl: string;
  followers: number;
  publicRepos: number;
}

const PREVIEW_MATRIX = [
  0, 1, 2, 0, 3, 2, 1,
  1, 2, 4, 2, 1, 3, 0,
  0, 3, 2, 4, 2, 1, 2,
  2, 1, 3, 2, 4, 3, 1,
  1, 0, 2, 3, 4, 2, 3,
];

export default function HomePage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<UserPreview | null>(null);
  const [checking, setChecking] = useState(false);

  useEffect(() => {
    const cleaned = username.trim().replace(/^@/, "");
    if (!cleaned || !validateGithubUsername(cleaned)) {
      setPreview(null);
      setChecking(false);
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setChecking(true);
      try {
        const res = await fetch(
          `https://api.github.com/users/${encodeURIComponent(cleaned)}`,
          { signal: controller.signal },
        );
        if (res.status === 404) {
          setPreview(null);
          setError(`No GitHub user found for "@${cleaned}".`);
          return;
        }
        if (!res.ok) {
          setPreview(null);
          return;
        }
        const data = await res.json();
        if (data?.type !== "User") {
          setPreview(null);
          setError(`"@${cleaned}" is an Organization, not a personal account.`);
          return;
        }
        setError(null);
        setPreview({
          username: data.login || cleaned,
          name: data.name || data.login || cleaned,
          avatarUrl: data.avatar_url,
          followers: Number(data.followers || 0),
          publicRepos: Number(data.public_repos || 0),
        });
      } catch {
        // Ignore aborted requests
      } finally {
        setChecking(false);
      }
    }, 450);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [username]);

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
    <main className="relative flex min-h-[100dvh] flex-col overflow-hidden bg-[#07070B] px-5 py-6 text-white sm:px-10 sm:py-8">
      {/* Bold Spotify-style Ambient SVG Ribbons */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <radialGradient id="homeGlowPink" cx="15%" cy="15%" r="45%">
            <stop offset="0%" stopColor="#FF2E93" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#FF2E93" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="homeGlowLime" cx="82%" cy="62%" r="45%">
            <stop offset="0%" stopColor="#B9FF66" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#B9FF66" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="homeGlowCyan" cx="55%" cy="12%" r="40%">
            <stop offset="0%" stopColor="#00F5D4" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#00F5D4" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1440" height="900" fill="url(#homeGlowPink)" />
        <rect width="1440" height="900" fill="url(#homeGlowLime)" />
        <rect width="1440" height="900" fill="url(#homeGlowCyan)" />
        <path
          d="M -80 760 C 320 560, 740 880, 1520 520 L 1520 940 L -80 940 Z"
          fill="#11101C"
          opacity="0.55"
        />
      </svg>
      <div className="noise-overlay pointer-events-none absolute inset-0" />

      {/* Top Navigation */}
      <nav className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between">
        <div className="inline-flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#B9FF66] text-black">
            <Github className="h-4 w-4" />
          </div>
          <span className="font-mono text-xs font-extrabold tracking-[0.18em] text-white">
            GITHUB WRAPPED
          </span>
        </div>

        <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 font-mono text-[11px] font-bold tracking-wider text-[#B9FF66]">
          2026 EDITION
        </span>
      </nav>

      {/* Split-Screen Editorial Hero */}
      <section className="relative z-10 mx-auto my-auto grid w-full max-w-6xl items-center gap-12 py-10 lg:grid-cols-12 lg:gap-8">
        {/* Left Column: Typography + Input */}
        <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#00F5D4]"
          >
            2026 Year in Review
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06 }}
            className="font-display text-5xl font-extrabold leading-[0.92] tracking-[-0.03em] sm:text-7xl"
          >
            Your Year in Code,
            <span className="mt-1.5 block bg-gradient-to-r from-[#B9FF66] via-[#00F5D4] to-[#FF2E93] bg-clip-text text-transparent">
              GitHub Wrapped.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.14 }}
            className="mt-5 max-w-lg text-base leading-relaxed text-white/70 sm:text-lg"
          >
            Rewind your 2026 commits, streaks, Touch-Grass breaks, and top
            languages into an interactive 10-slide story and shareable summary
            poster.
          </motion.p>

          {/* Spacious Input Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-8 w-full max-w-xl"
          >
            <div className="flex flex-col gap-2.5 rounded-[22px] border border-white/15 bg-[#12121B]/95 p-2 shadow-[0_24px_70px_rgba(0,0,0,0.65)] sm:flex-row sm:items-center">
              <div className="flex min-w-0 flex-1 items-center gap-2.5 rounded-2xl bg-black/45 px-4 py-3.5">
                {checking ? (
                  <Loader2 className="h-5 w-5 shrink-0 animate-spin text-[#B9FF66]" />
                ) : preview ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={preview.avatarUrl}
                    alt={preview.username}
                    className="h-6 w-6 shrink-0 rounded-full border border-[#B9FF66] object-cover"
                  />
                ) : (
                  <span className="font-mono text-base font-bold text-[#B9FF66]">
                    @
                  </span>
                )}

                <input
                  type="text"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Enter GitHub username"
                  aria-label="GitHub username"
                  autoComplete="off"
                  className="min-w-0 w-full bg-transparent font-mono text-sm text-white placeholder:text-white/40 focus:outline-none sm:text-base"
                />
              </div>

              <button
                type="submit"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-[#B9FF66] px-6 py-3.5 font-display text-base font-extrabold text-black shadow-lg transition hover:brightness-105 active:scale-[0.98]"
              >
                Unwrap 2026
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-2.5 min-h-[20px]">
              {error ? (
                <p className="font-mono text-xs text-[#FF2E93]">{error}</p>
              ) : preview ? (
                <motion.p
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-mono text-xs text-[#00F5D4]"
                >
                  Ready: {preview.name} (@{preview.username}) ·{" "}
                  {preview.followers.toLocaleString()} followers
                </motion.p>
              ) : null}
            </div>
          </motion.form>
        </div>

        {/* Right Column: Fanned 9:16 Wrapped Story Preview Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.24, duration: 0.5 }}
          className="relative hidden items-center justify-center lg:col-span-5 lg:flex"
        >
          {/* Back Left Fan Card */}
          <div className="pointer-events-none absolute -translate-x-12 translate-y-3 -rotate-6 h-[400px] w-[235px] rounded-[28px] border border-white/10 bg-gradient-to-br from-[#3A0CA3] to-[#FF2E93]/40 opacity-55 shadow-2xl" />

          {/* Back Right Fan Card */}
          <div className="pointer-events-none absolute translate-x-12 translate-y-4 rotate-6 h-[400px] w-[235px] rounded-[28px] border border-white/10 bg-gradient-to-br from-[#064E3B] to-[#00F5D4]/30 opacity-55 shadow-2xl" />

          {/* Front Hero Preview Card (reacts live when typing a username!) */}
          <div className="relative flex h-[430px] w-[265px] flex-col justify-between overflow-hidden rounded-[28px] border border-white/20 bg-gradient-to-b from-[#17122B] via-[#0E0D17] to-[#09090F] p-5 shadow-[0_30px_90px_rgba(0,0,0,0.85)]">
            <div className="noise-overlay pointer-events-none absolute inset-0" />

            {/* Mock progress bar */}
            <div className="relative z-10 flex gap-1">
              {[100, 100, 70, 0, 0].map((w, i) => (
                <div key={i} className="h-1 flex-1 rounded-full bg-white/20">
                  <div
                    style={{ width: `${w}%` }}
                    className="h-full rounded-full bg-white"
                  />
                </div>
              ))}
            </div>

            {/* Identity slot */}
            <div className="relative z-10 flex items-center gap-2.5">
              {preview ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={preview.avatarUrl}
                  alt={preview.username}
                  className="h-10 w-10 rounded-2xl border-2 border-[#B9FF66] object-cover"
                />
              ) : (
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#B9FF66] text-black">
                  <Github className="h-5 w-5" />
                </div>
              )}
              <div className="min-w-0">
                <div className="truncate font-display text-sm font-extrabold text-white">
                  {preview ? preview.name : "Your 2026 Deck"}
                </div>
                <div className="truncate font-mono text-[10px] text-[#B9FF66]">
                  {preview ? `@${preview.username}` : "@username · 10 slides"}
                </div>
              </div>
            </div>

            {/* Mini glowing heatmap preview */}
            <div className="relative z-10 rounded-2xl border border-white/10 bg-black/55 p-3">
              <div className="mb-2 flex items-center justify-between font-mono text-[9px] uppercase tracking-wider text-white/55">
                <span>2026 Matrix</span>
                <span className="text-[#00F5D4]">Live</span>
              </div>
              <div className="grid grid-cols-7 gap-1.5">
                {PREVIEW_MATRIX.map((lvl, idx) => (
                  <span
                    key={idx}
                    className={`aspect-square rounded-[3px] ${
                      lvl === 0
                        ? "bg-white/10"
                        : lvl === 1
                          ? "bg-[#3178C6]/70"
                          : lvl === 2
                            ? "bg-[#00F5D4]/80"
                            : lvl === 3
                              ? "bg-[#FF2E93]/85"
                              : "bg-[#B9FF66]"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Accent footer */}
            <div className="relative z-10 rounded-2xl bg-[#B9FF66] px-3.5 py-2.5 text-black">
              <div className="font-mono text-[9px] font-extrabold uppercase tracking-wider text-black/65">
                Ready to Unwrap
              </div>
              <div className="font-display text-sm font-extrabold">
                {preview
                  ? `${preview.publicRepos} public repos · 2026`
                  : "Stats · Archeology · Personality"}
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
