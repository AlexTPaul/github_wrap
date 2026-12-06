import {
  assembleWrappedData,
  computeCalendarMetrics,
} from "@/lib/wrapped/calculators";
import type {
  ContributionDay,
  RepoStat,
  SampledCommit,
  WrappedData,
} from "@/types/wrapped";

function generateSyntheticDays(
  year: number,
  maxDay: string,
  pattern: "night" | "oss" | "weekend",
): ContributionDay[] {
  const days: ContributionDay[] = [];
  const start = Date.UTC(year, 0, 1);
  const end = Date.UTC(year, 11, 31);
  let seed = pattern === "night" ? 17 : pattern === "oss" ? 41 : 73;

  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  for (let ts = start; ts <= end; ts += 86400000) {
    const dt = new Date(ts);
    const date = dt.toISOString().slice(0, 10);
    if (date > maxDay) break;

    const dow = dt.getUTCDay();
    const month = dt.getUTCMonth();
    const isWeekend = dow === 0 || dow === 6;

    if (month === 7 && dt.getUTCDate() >= 10 && dt.getUTCDate() <= 20) {
      days.push({ date, count: 0 });
      continue;
    }

    let prob = 0.68;
    let maxCount = 9;
    if (pattern === "weekend") {
      prob = isWeekend ? 0.88 : 0.34;
      maxCount = isWeekend ? 14 : 4;
    } else if (pattern === "oss") {
      prob = isWeekend ? 0.45 : 0.78;
      maxCount = month === 9 ? 16 : 8;
    } else {
      prob = month === 10 ? 0.92 : 0.66;
      maxCount = month === 10 ? 15 : 10;
    }

    const active = rand() < prob;
    days.push({
      date,
      count: active ? Math.max(1, Math.floor(rand() * maxCount) + 1) : 0,
    });
  }
  return days;
}

function buildDemoProfile(
  key: "maya-builds" | "alex-oss" | "sam-weekends",
): WrappedData {
  const cutoff = "2026-12-07";

  const configs = {
    "maya-builds": {
      username: "maya-builds",
      name: "Maya Lin",
      followers: 1240,
      publicRepos: 42,
      pattern: "night" as const,
      prs: 64,
      issues: 29,
      reviews: 41,
      externalRepos: 5,
      reposContributedTo: 18,
      rawLanguages: [
        { name: "TypeScript", bytes: 482000, color: "#3178C6" },
        { name: "Rust", bytes: 194000, color: "#DEA584" },
        { name: "CSS", bytes: 88000, color: "#563D7C" },
        { name: "Python", bytes: 64000, color: "#3776AB" },
        { name: "Shell", bytes: 22000, color: "#89E051" },
      ],
      topRepos: [
        {
          name: "pulse-ui",
          nameWithOwner: "maya-builds/pulse-ui",
          description: "Zero-runtime kinetic motion primitives for React 19",
          stars: 842,
          forks: 67,
          commits2026: 318,
          primaryLanguage: "TypeScript",
          isOwnedByUser: true,
          isFork: false,
          createdAt: "2026-02-14T10:00:00Z",
          pushedAt: "2026-12-05T02:14:00Z",
        },
        {
          name: "warp-cache",
          nameWithOwner: "maya-builds/warp-cache",
          description: "Tiny Rust edge-KV proxy with predictive preloading",
          stars: 310,
          forks: 22,
          commits2026: 164,
          primaryLanguage: "Rust",
          isOwnedByUser: true,
          isFork: false,
          createdAt: "2026-05-03T18:00:00Z",
          pushedAt: "2026-11-29T23:40:00Z",
        },
        {
          name: "shader-playground",
          nameWithOwner: "maya-builds/shader-playground",
          description: "Interactive WebGPU halftone & noise lab",
          stars: 195,
          forks: 14,
          commits2026: 98,
          primaryLanguage: "TypeScript",
          isOwnedByUser: true,
          isFork: false,
          createdAt: "2026-08-22T01:00:00Z",
          pushedAt: "2026-11-21T01:12:00Z",
        },
        {
          name: "dotfiles",
          nameWithOwner: "maya-builds/dotfiles",
          description: "Neovim + Ghostty + tmux setup",
          stars: 89,
          forks: 11,
          commits2026: 64,
          primaryLanguage: "Shell",
          isOwnedByUser: true,
          isFork: false,
          createdAt: "2024-03-11T09:00:00Z",
          pushedAt: "2026-12-01T00:18:00Z",
        },
        {
          name: "mdx-deck",
          nameWithOwner: "maya-builds/mdx-deck",
          description: "Keyboard-first conference slides in MDX",
          stars: 52,
          forks: 5,
          commits2026: 41,
          primaryLanguage: "TypeScript",
          isOwnedByUser: true,
          isFork: false,
          createdAt: "2026-09-10T22:00:00Z",
          pushedAt: "2026-09-13T01:00:00Z",
        },
      ] as RepoStat[],
      commits: [
        {
          repo: "maya-builds/pulse-ui",
          authoredDate: "2026-11-12T23:42:10-08:00",
          committedDate: "2026-11-12T23:42:10-08:00",
          messageHeadline: "feat: spring physics interpolation for story cards ✨",
          additions: 1420,
          deletions: 380,
        },
        {
          repo: "maya-builds/pulse-ui",
          authoredDate: "2026-11-13T01:18:45-08:00",
          committedDate: "2026-11-13T01:18:45-08:00",
          messageHeadline: "fix: safari blur flicker on gesture drag",
          additions: 48,
          deletions: 29,
        },
        {
          repo: "maya-builds/pulse-ui",
          authoredDate: "2026-11-14T00:09:11-08:00",
          committedDate: "2026-11-14T00:09:11-08:00",
          messageHeadline: "wip",
          additions: 192,
          deletions: 14,
        },
        {
          repo: "maya-builds/warp-cache",
          authoredDate: "2026-10-19T22:55:00-07:00",
          committedDate: "2026-10-19T22:55:00-07:00",
          messageHeadline: "refactor: zero-copy ring buffer + cleanup old trait",
          additions: 640,
          deletions: 910,
        },
        {
          repo: "maya-builds/warp-cache",
          authoredDate: "2026-10-20T02:04:33-07:00",
          committedDate: "2026-10-20T02:04:33-07:00",
          messageHeadline: "fix: edge ttl overflow pls work 🔥",
          additions: 34,
          deletions: 12,
        },
        {
          repo: "maya-builds/shader-playground",
          authoredDate: "2026-09-25T23:12:00-07:00",
          committedDate: "2026-09-25T23:12:00-07:00",
          messageHeadline: "feat: halftone grain shader pass",
          additions: 520,
          deletions: 85,
        },
      ] as SampledCommit[],
    },
    "alex-oss": {
      username: "alex-oss",
      name: "Alex Rivera",
      followers: 2890,
      publicRepos: 67,
      pattern: "oss" as const,
      prs: 184,
      issues: 92,
      reviews: 156,
      externalRepos: 29,
      reposContributedTo: 36,
      rawLanguages: [
        { name: "Go", bytes: 410000, color: "#00ADD8" },
        { name: "TypeScript", bytes: 390000, color: "#3178C6" },
        { name: "Python", bytes: 140000, color: "#3776AB" },
        { name: "Dockerfile", bytes: 45000, color: "#384D54" },
      ],
      topRepos: [
        {
          name: "cli-kit",
          nameWithOwner: "open-tooling/cli-kit",
          description: "Composable terminal spinners and prompts in Go",
          stars: 3420,
          forks: 285,
          commits2026: 210,
          primaryLanguage: "Go",
          isOwnedByUser: false,
          isFork: false,
          createdAt: "2023-06-01T10:00:00Z",
          pushedAt: "2026-12-06T16:20:00Z",
        },
        {
          name: "vitest-reporter",
          nameWithOwner: "alex-oss/vitest-reporter",
          description: "Compact GitHub Actions summary reporter",
          stars: 415,
          forks: 39,
          commits2026: 132,
          primaryLanguage: "TypeScript",
          isOwnedByUser: true,
          isFork: false,
          createdAt: "2026-01-19T12:00:00Z",
          pushedAt: "2026-11-30T14:15:00Z",
        },
        {
          name: "astro-docs",
          nameWithOwner: "withastro/docs",
          description: "Astro documentation",
          stars: 2800,
          forks: 1400,
          commits2026: 88,
          primaryLanguage: "TypeScript",
          isOwnedByUser: false,
          isFork: false,
          createdAt: "2022-01-01T00:00:00Z",
          pushedAt: "2026-12-04T11:00:00Z",
        },
      ] as RepoStat[],
      commits: [
        {
          repo: "open-tooling/cli-kit",
          authoredDate: "2026-10-14T15:12:00+02:00",
          committedDate: "2026-10-14T15:12:00+02:00",
          messageHeadline: "feat: accessible screen-reader fallback for spinners",
          additions: 390,
          deletions: 112,
        },
        {
          repo: "alex-oss/vitest-reporter",
          authoredDate: "2026-10-15T11:20:00+02:00",
          committedDate: "2026-10-15T11:20:00+02:00",
          messageHeadline: "fix: escape markdown pipe characters in table",
          additions: 28,
          deletions: 9,
        },
        {
          repo: "withastro/docs",
          authoredDate: "2026-11-02T17:45:00+01:00",
          committedDate: "2026-11-02T17:45:00+01:00",
          messageHeadline: "docs: clarify middleware cookie behavior 🚀",
          additions: 64,
          deletions: 21,
        },
      ] as SampledCommit[],
    },
    "sam-weekends": {
      username: "sam-weekends",
      name: "Samira Patel",
      followers: 512,
      publicRepos: 31,
      pattern: "weekend" as const,
      prs: 22,
      issues: 14,
      reviews: 9,
      externalRepos: 2,
      reposContributedTo: 11,
      rawLanguages: [
        { name: "Python", bytes: 380000, color: "#3776AB" },
        { name: "Svelte", bytes: 195000, color: "#FF3E00" },
        { name: "C++", bytes: 130000, color: "#F34B7D" },
        { name: "TypeScript", bytes: 90000, color: "#3178C6" },
      ],
      topRepos: [
        {
          name: "synth-box",
          nameWithOwner: "sam-weekends/synth-box",
          description: "Browser granular synthesizer + MIDI visualizer",
          stars: 340,
          forks: 28,
          commits2026: 194,
          primaryLanguage: "Svelte",
          isOwnedByUser: true,
          isFork: false,
          createdAt: "2026-03-07T14:00:00Z",
          pushedAt: "2026-12-06T20:10:00Z",
        },
        {
          name: "plant-vision",
          nameWithOwner: "sam-weekends/plant-vision",
          description: "Tiny PyTorch classifier for sleepy houseplants",
          stars: 128,
          forks: 12,
          commits2026: 112,
          primaryLanguage: "Python",
          isOwnedByUser: true,
          isFork: false,
          createdAt: "2026-06-14T16:00:00Z",
          pushedAt: "2026-11-15T19:00:00Z",
        },
      ] as RepoStat[],
      commits: [
        {
          repo: "sam-weekends/synth-box",
          authoredDate: "2026-11-28T16:40:00-05:00",
          committedDate: "2026-11-28T16:40:00-05:00",
          messageHeadline: "feat: polyphonic arpeggiator mode ⚡",
          additions: 780,
          deletions: 140,
        },
        {
          repo: "sam-weekends/synth-box",
          authoredDate: "2026-11-29T13:15:00-05:00",
          committedDate: "2026-11-29T13:15:00-05:00",
          messageHeadline: "fix: audio clip on filter sweep",
          additions: 22,
          deletions: 15,
        },
      ] as SampledCommit[],
    },
  };

  const cfg = configs[key];
  const days2026 = generateSyntheticDays(2026, cutoff, cfg.pattern);
  const days2025 = generateSyntheticDays(2025, "2025-12-31", cfg.pattern).map(
    (d) => ({ ...d, count: Math.max(0, Math.round(d.count * 0.72)) }),
  );

  const calendar = computeCalendarMetrics(days2026, days2025, cutoff);
  const total2026 = days2026.reduce((s, d) => s + d.count, 0);
  const total2025 = days2025.reduce((s, d) => s + d.count, 0);

  return assembleWrappedData({
    dataSource: "demo",
    profile: {
      username: cfg.username,
      name: cfg.name,
      avatarUrl: `https://api.dicebear.com/9.x/glass/svg?seed=${cfg.username}`,
      avatarDataUrl: null,
      followers: cfg.followers,
      publicRepos: cfg.publicRepos,
    },
    totals: {
      totalContributions: total2026,
      commits: Math.max(1, total2026 - cfg.prs - cfg.issues - cfg.reviews),
      pullRequests: cfg.prs,
      issues: cfg.issues,
      reviews: cfg.reviews,
      repositoriesContributedTo: cfg.reposContributedTo,
      externalReposCount: cfg.externalRepos,
      totalStars: cfg.topRepos.reduce((s, r) => s + r.stars, 0),
    },
    totalContributions2025: total2025,
    calendar,
    rawLanguages: cfg.rawLanguages,
    sampledCommits: cfg.commits,
    allRepos: cfg.topRepos,
    topRepos: cfg.topRepos,
  });
}

const DEMO_PROFILES: Record<string, WrappedData> = {
  "maya-builds": buildDemoProfile("maya-builds"),
  "alex-oss": buildDemoProfile("alex-oss"),
  "sam-weekends": buildDemoProfile("sam-weekends"),
};

export function getDemoWrapped(username: string): WrappedData | null {
  return DEMO_PROFILES[username.trim().toLowerCase()] || null;
}
