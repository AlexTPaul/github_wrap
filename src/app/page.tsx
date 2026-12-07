"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2 } from "lucide-react";
import { validateGithubUsername } from "@/lib/wrapped/calculators";

interface UserPreview {
  username: string;
  name: string;
  avatarUrl: string;
  followers: number;
}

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
    <main className="relative flex min-h-[100dvh] flex-col bg-[#09090B] px-5 py-6 text-white sm:px-10 sm:py-8">
      {/* Subtle architectural vignette — no rainbow blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(185,255,102,0.07),transparent_58%)]"
      />
      <div
        aria-hidden="true"
        className="wrapped-grid-bg pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_65%_55%_at_50%_45%,#000_30%,transparent_100%)]"
      />

      {/* Minimal Header */}
      <header className="relative z-10 mx-auto flex w-full max-w-4xl items-center justify-between">
        <div className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.png"
            alt="GitHub Wrapped"
            width={28}
            height={28}
            className="h-7 w-7 shrink-0 rounded-[7px]"
          />
          <span className="font-mono text-xs tracking-wider text-white/90">
            github-wrapped
          </span>
        </div>
        <span className="font-mono text-xs text-white/45">2026</span>
      </header>

      {/* Focused Editorial Centerpiece */}
      <section className="relative z-10 mx-auto my-auto flex w-full max-w-2xl flex-col items-center py-12 text-center">
        <h1 className="font-display text-5xl font-extrabold leading-[0.95] tracking-[-0.035em] text-white sm:text-[72px]">
          GitHub Wrapped
          <span className="ml-3 text-[#B9FF66]">2026</span>
        </h1>

        <p className="mt-4 max-w-md text-sm leading-relaxed text-white/60 sm:text-base">
          Your commits, streaks, top languages, and developer personality—turned
          into a 10-slide year in review.
        </p>

        {/* GitHub URL Style Input Bar */}
        <form onSubmit={handleSubmit} className="mt-8 w-full max-w-lg">
          <div className="flex flex-col gap-2 rounded-2xl border border-white/15 bg-[#111115] p-1.5 shadow-2xl transition-colors focus-within:border-[#B9FF66]/60 sm:flex-row sm:items-center">
            <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl bg-black/50 px-3.5 py-3">
              {checking ? (
                <Loader2 className="h-4 w-4 shrink-0 animate-spin text-[#B9FF66]" />
              ) : preview ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={preview.avatarUrl}
                  alt={preview.username}
                  className="h-5 w-5 shrink-0 rounded-full object-cover"
                />
              ) : (
                <span className="shrink-0 select-none font-mono text-xs text-white/40 sm:text-sm">
                  github.com/
                </span>
              )}

              <input
                type="text"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="username"
                aria-label="GitHub username"
                autoComplete="off"
                className="min-w-0 w-full bg-transparent font-mono text-sm text-white placeholder:text-white/30 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#B9FF66] px-5 py-3 font-display text-sm font-extrabold text-black transition hover:brightness-105 active:scale-[0.98]"
            >
              Unwrap
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-3 min-h-[20px]">
            {error ? (
              <p className="font-mono text-xs text-[#FF4D6D]">{error}</p>
            ) : preview ? (
              <p className="font-mono text-xs text-white/65">
                <span className="text-[#B9FF66]">{preview.name}</span> ·{" "}
                {preview.followers.toLocaleString()} followers
              </p>
            ) : null}
          </div>
        </form>
      </section>

      <footer className="relative z-10 mx-auto w-full max-w-4xl text-center font-mono text-[11px] text-white/35">
        Public GitHub profiles · 2026 · Built by{" "}
        <a
          href="https://github.com/AlexTPaul"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white/65 underline decoration-white/20 underline-offset-4 transition hover:text-[#B9FF66] hover:decoration-[#B9FF66]/60"
        >
          @AlexTPaul
        </a>
      </footer>
    </main>
  );
}
