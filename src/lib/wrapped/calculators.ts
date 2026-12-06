import type {
  ArchetypeId,
  ContributionDay,
  LanguageStat,
  MonthlyStat,
  PersonalityResult,
  RepoStat,
  SampledCommit,
  WrappedData,
} from "@/types/wrapped";

export const GITHUB_USERNAME_REGEX =
  /^[a-zA-Z0-9](?:[a-zA-Z0-9]|-(?=[a-zA-Z0-9])){0,38}$/;

export function validateGithubUsername(username: string): boolean {
  return GITHUB_USERNAME_REGEX.test(username.trim());
}

const MONTH_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const MONTH_FULL = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const LANGUAGE_GENRES: Record<string, { color: string; genre: string }> = {
  TypeScript: { color: "#3178C6", genre: "Strict-Type Synthwave" },
  JavaScript: { color: "#F7DF1E", genre: "Browser Funk" },
  Python: { color: "#3776AB", genre: "Script & Neural Pop" },
  Rust: { color: "#DEA584", genre: "Zero-Cost Heavy Metal" },
  Go: { color: "#00ADD8", genre: "Goroutine Groove" },
  Java: { color: "#B07219", genre: "Enterprise Orchestra" },
  "C++": { color: "#F34B7D", genre: "Bare-Metal Techno" },
  C: { color: "#555555", genre: "Kernel Classics" },
  "C#": { color: "#178600", genre: "Managed Harmonics" },
  Swift: { color: "#F05138", genre: "Cupertino Indie" },
  Kotlin: { color: "#A97BFF", genre: "Coroutines & Chill" },
  Ruby: { color: "#CC342D", genre: "Gemstone Jazz" },
  PHP: { color: "#4F5D95", genre: "Server-Side Disco" },
  HTML: { color: "#E34C26", genre: "Markup Minimal" },
  CSS: { color: "#563D7C", genre: "Grid & Flex Couture" },
  SCSS: { color: "#C6538C", genre: "Styled Soul" },
  Shell: { color: "#89E051", genre: "Terminal Beats" },
  Dart: { color: "#00B4AB", genre: "Cross-Platform Bounce" },
  Vue: { color: "#41B883", genre: "Reactive Electro" },
  Svelte: { color: "#FF3E00", genre: "Compiler Punk" },
  Jupyter: { color: "#DA5B0B", genre: "Notebook Lo-Fi" },
  "Jupyter Notebook": { color: "#DA5B0B", genre: "Notebook Lo-Fi" },
  SQL: { color: "#E38C00", genre: "Relational R&B" },
  Dockerfile: { color: "#384D54", genre: "Container Ambient" },
};

const STOPWORDS = new Set([
  "the",
  "a",
  "an",
  "to",
  "of",
  "in",
  "for",
  "on",
  "with",
  "and",
  "or",
  "is",
  "by",
  "from",
  "as",
  "at",
  "it",
  "this",
  "that",
  "be",
  "are",
  "was",
  "into",
  "up",
  "out",
  "no",
  "not",
  "new",
  "use",
]);

function parseUtcDate(dateStr: string): Date {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(Date.UTC(y, (m || 1) - 1, d || 1));
}

function formatHourRange(hour: number): string {
  const formatSingle = (h: number) => {
    const norm = ((h % 24) + 24) % 24;
    if (norm === 0) return "12 AM";
    if (norm === 12) return "12 PM";
    return norm < 12 ? `${norm} AM` : `${norm - 12} PM`;
  };
  return `${formatSingle(hour)} – ${formatSingle(hour + 1)}`;
}

export function extractLocalHour(isoDateStr: string): number {
  const match = /T(\d{2}):/.exec(isoDateStr);
  if (match) {
    const parsed = Number(match[1]);
    if (parsed >= 0 && parsed <= 23) return parsed;
  }
  const dt = new Date(isoDateStr);
  return Number.isNaN(dt.getTime()) ? 12 : dt.getUTCHours();
}

export function computeLongestStreak(days: ContributionDay[]): {
  count: number;
  startDate: string | null;
  endDate: string | null;
} {
  let bestCount = 0;
  let bestStart: string | null = null;
  let bestEnd: string | null = null;

  let curCount = 0;
  let curStart: string | null = null;

  for (const day of days) {
    if (day.count > 0) {
      if (curCount === 0) curStart = day.date;
      curCount += 1;
      if (curCount > bestCount) {
        bestCount = curCount;
        bestStart = curStart;
        bestEnd = day.date;
      }
    } else {
      curCount = 0;
      curStart = null;
    }
  }

  return { count: bestCount, startDate: bestStart, endDate: bestEnd };
}

export function computeCalendarMetrics(
  rawDays2026: ContributionDay[],
  rawDays2025: ContributionDay[],
  cutoffDate: string = "2026-12-31",
) {
  const days2026 = [...rawDays2026]
    .filter((d) => d.date.startsWith("2026-") && d.date <= cutoffDate)
    .sort((a, b) => a.date.localeCompare(b.date));

  const days2025 = [...rawDays2025]
    .filter((d) => d.date.startsWith("2025-"))
    .sort((a, b) => a.date.localeCompare(b.date));

  const totalDaysInYear = Math.max(days2026.length, 1);
  const activeDays = days2026.filter((d) => d.count > 0).length;
  const activeDaysPct = Math.round((activeDays / totalDaysInYear) * 100);

  const longestStreak = computeLongestStreak(days2026);
  const streak2025 = computeLongestStreak(days2025).count;

  // Longest zero-contribution drought between first active day and cutoffDate
  const firstActiveIdx = days2026.findIndex((d) => d.count > 0);
  let longestDrought = {
    count: 0,
    startDate: null as string | null,
    endDate: null as string | null,
  };
  if (firstActiveIdx !== -1) {
    let curZero = 0;
    let curStart: string | null = null;
    for (let i = firstActiveIdx; i < days2026.length; i++) {
      const day = days2026[i];
      if (day.count === 0) {
        if (curZero === 0) curStart = day.date;
        curZero += 1;
        if (curZero > longestDrought.count) {
          longestDrought = {
            count: curZero,
            startDate: curStart,
            endDate: day.date,
          };
        }
      } else {
        curZero = 0;
        curStart = null;
      }
    }
  }

  let busiestDay = { date: null as string | null, count: 0 };
  const monthlyTotals = new Array(12).fill(0);
  const weekdayBuckets = new Array(7).fill(0);
  let weekdayCount = 0;
  let weekendCount = 0;

  for (const day of days2026) {
    if (day.count > busiestDay.count) {
      busiestDay = { date: day.date, count: day.count };
    }
    const dt = parseUtcDate(day.date);
    const monthIdx = dt.getUTCMonth();
    const dow = dt.getUTCDay();
    monthlyTotals[monthIdx] += day.count;
    weekdayBuckets[dow] += day.count;
    if (dow === 0 || dow === 6) {
      weekendCount += day.count;
    } else {
      weekdayCount += day.count;
    }
  }

  const totalFromDays = weekdayCount + weekendCount;
  const weekendPct =
    totalFromDays > 0 ? Math.round((weekendCount / totalFromDays) * 100) : 0;
  const weekdayPct = totalFromDays > 0 ? 100 - weekendPct : 0;

  let favDowIdx = 1;
  let favDowMax = -1;
  weekdayBuckets.forEach((val, idx) => {
    if (val > favDowMax) {
      favDowMax = val;
      favDowIdx = idx;
    }
  });

  const monthlyStats: MonthlyStat[] = monthlyTotals.map((count, idx) => ({
    monthIndex: idx,
    month: MONTH_SHORT[idx],
    fullMonth: MONTH_FULL[idx],
    count,
  }));

  const cutoffMonth = Number(cutoffDate.split("-")[1] || 12) - 1;
  const elapsedMonths = monthlyStats.slice(0, Math.max(cutoffMonth + 1, 1));
  const mvpMonth = elapsedMonths.reduce((best, cur) =>
    cur.count > best.count ? cur : best,
  );

  const maxDayCount = Math.max(busiestDay.count, 1);
  const weeks: WrappedData["calendar"]["weeks"] = [];
  for (let i = 0; i < days2026.length; i += 7) {
    const slice = days2026.slice(i, i + 7).map((d) => {
      let level = 0;
      if (d.count > 0) {
        const ratio = d.count / maxDayCount;
        if (ratio > 0.75) level = 4;
        else if (ratio > 0.45) level = 3;
        else if (ratio > 0.2) level = 2;
        else level = 1;
      }
      return { date: d.date, count: d.count, level };
    });
    weeks.push({ days: slice });
  }

  return {
    activeDays,
    activeDaysPct,
    longestStreak,
    longestDrought,
    busiestDay,
    monthlyStats,
    mvpMonth,
    weekdayCount,
    weekendCount,
    weekdayPct,
    weekendPct,
    favoriteDayOfWeek: WEEKDAYS[favDowIdx],
    weeks,
    streak2025,
  };
}

export function computeLanguageStats(
  rawLanguages: Array<{ name: string; color?: string | null; bytes: number }>,
): LanguageStat[] {
  const agg = new Map<string, { bytes: number; color: string }>();
  for (const item of rawLanguages) {
    if (!item.name || item.bytes <= 0) continue;
    const prev = agg.get(item.name);
    const meta = LANGUAGE_GENRES[item.name];
    agg.set(item.name, {
      bytes: (prev?.bytes || 0) + item.bytes,
      color: item.color || meta?.color || "#A855F7",
    });
  }

  const sorted = Array.from(agg.entries())
    .sort((a, b) => b[1].bytes - a[1].bytes)
    .slice(0, 5);

  const topTotalBytes = sorted.reduce((sum, [, v]) => sum + v.bytes, 0);
  if (topTotalBytes === 0) return [];

  return sorted.map(([name, info]) => ({
    name,
    color: info.color,
    bytes: info.bytes,
    percentage: Math.max(1, Math.round((info.bytes / topTotalBytes) * 100)),
    genreTag: LANGUAGE_GENRES[name]?.genre || `${name} Grooves`,
  }));
}

export function computeHourlyMetrics(commits: SampledCommit[]) {
  const distribution = new Array(24).fill(0);
  for (const c of commits) {
    const hour = extractLocalHour(c.authoredDate || c.committedDate);
    distribution[hour] += 1;
  }

  const total = commits.length;
  if (total === 0) {
    return {
      distribution,
      peakHour: 14,
      peakLabel: "No commit timestamps sampled",
      nightPct: 0,
      morningPct: 0,
      afternoonPct: 0,
      eveningPct: 0,
      hasTimeData: false,
    };
  }

  let peakHour = 0;
  let peakVal = -1;
  distribution.forEach((count, hour) => {
    if (count > peakVal) {
      peakVal = count;
      peakHour = hour;
    }
  });

  const sumHours = (hours: number[]) =>
    hours.reduce((acc, h) => acc + distribution[h], 0);

  return {
    distribution,
    peakHour,
    peakLabel: formatHourRange(peakHour),
    nightPct: Math.round((sumHours([21, 22, 23, 0, 1, 2, 3, 4]) / total) * 100),
    morningPct: Math.round((sumHours([5, 6, 7, 8, 9, 10, 11]) / total) * 100),
    afternoonPct: Math.round((sumHours([12, 13, 14, 15, 16]) / total) * 100),
    eveningPct: Math.round((sumHours([17, 18, 19, 20]) / total) * 100),
    hasTimeData: true,
  };
}

export function computeCommitArcheology(commits: SampledCommit[]) {
  if (commits.length === 0) {
    return {
      sampledCommitCount: 0,
      totalAdditions: 0,
      totalDeletions: 0,
      biggestCommit: null,
      shortestCommit: null,
      fixCount: 0,
      wipCount: 0,
      emojiCount: 0,
      topKeywords: [],
      chaosScore: 15,
      chaosLabel: "Stealth Operator",
    };
  }

  let totalAdditions = 0;
  let totalDeletions = 0;
  let biggestCommit: WrappedData["archeology"]["biggestCommit"] = null;
  let biggestSize = -1;

  let shortestCommit: WrappedData["archeology"]["shortestCommit"] = null;
  let shortestLen = Infinity;

  let fixCount = 0;
  let wipCount = 0;
  let mergeOrRevertCount = 0;
  let emojiCount = 0;
  let lateNightCount = 0;
  const wordCounts = new Map<string, number>();

  const emojiRegex = /\p{Extended_Pictographic}/gu;

  for (const c of commits) {
    totalAdditions += c.additions;
    totalDeletions += c.deletions;

    const changeSize = c.additions + c.deletions;
    const headline = c.messageHeadline.trim();

    if (changeSize > biggestSize && headline) {
      biggestSize = changeSize;
      biggestCommit = {
        message: headline.slice(0, 72),
        repo: c.repo,
        additions: c.additions,
        deletions: c.deletions,
      };
    }

    if (headline.length > 0 && headline.length < shortestLen) {
      shortestLen = headline.length;
      shortestCommit = {
        message: headline.slice(0, 48),
        repo: c.repo,
      };
    }

    if (/\bfix(es|ed|ing)?\b/i.test(headline)) fixCount += 1;
    if (/\bwip\b/i.test(headline)) wipCount += 1;
    if (/\b(revert|hotfix|oops|pls|temp)\b/i.test(headline)) {
      mergeOrRevertCount += 1;
    }

    const emojis = headline.match(emojiRegex);
    if (emojis) emojiCount += emojis.length;

    const hour = extractLocalHour(c.authoredDate || c.committedDate);
    if (hour >= 22 || hour <= 4) lateNightCount += 1;

    const words = headline
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length >= 3 && !STOPWORDS.has(w));
    for (const w of words) {
      wordCounts.set(w, (wordCounts.get(w) || 0) + 1);
    }
  }

  const topKeywords = Array.from(wordCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([word, count]) => ({ word, count }));

  const fixRatio = (fixCount + wipCount + mergeOrRevertCount) / commits.length;
  const lateRatio = lateNightCount / commits.length;
  const chaosScore = Math.min(
    99,
    Math.max(12, Math.round(fixRatio * 55 + lateRatio * 35 + 15)),
  );

  let chaosLabel = "Zen Craftsperson";
  if (chaosScore >= 75) chaosLabel = "Production Daredevil";
  else if (chaosScore >= 52) chaosLabel = "Electric Chaos";
  else if (chaosScore >= 32) chaosLabel = "Calculated Hustler";

  return {
    sampledCommitCount: commits.length,
    totalAdditions,
    totalDeletions,
    biggestCommit,
    shortestCommit,
    fixCount,
    wipCount,
    emojiCount,
    topKeywords,
    chaosScore,
    chaosLabel,
  };
}

export function computeStarterVsFinisher(repos: RepoStat[]) {
  const created2026 = repos.filter(
    (r) => r.isOwnedByUser && !r.isFork && r.createdAt.startsWith("2026-"),
  );
  const maintainedCount = created2026.filter((r) => {
    const createdMs = new Date(r.createdAt).getTime();
    const pushedMs = new Date(r.pushedAt).getTime();
    return pushedMs - createdMs > 1000 * 60 * 60 * 24 * 14;
  }).length;

  const createdIn2026Count = created2026.length;
  let starterLabel = "Steady Maintainer";
  if (createdIn2026Count >= 8 && maintainedCount <= 2) {
    starterLabel = "Serial Idea Spark";
  } else if (createdIn2026Count >= 4 && maintainedCount >= 3) {
    starterLabel = "Full-Cycle Shipper";
  } else if (createdIn2026Count === 0) {
    starterLabel = "Deep-Craft Loyalist";
  }

  return {
    createdIn2026Count,
    maintainedCount,
    starterLabel,
  };
}

interface PersonalityBlueprint {
  id: ArchetypeId;
  title: string;
  emoji: string;
  badge: string;
  tagline: string;
  gradient: [string, string, string];
  accentColor: string;
}

const PERSONALITIES: Record<ArchetypeId, PersonalityBlueprint> = {
  "night-owl": {
    id: "night-owl",
    title: "The Night Owl",
    emoji: "🌙",
    badge: "AFTER-HOURS ARCHITECT",
    tagline: "Sleep is optional when the build finally passes.",
    gradient: ["#1A103D", "#4C1D95", "#EC4899"],
    accentColor: "#F472B6",
  },
  "consistent-builder": {
    id: "consistent-builder",
    title: "The Consistent Builder",
    emoji: "🔥",
    badge: "UNSTOPPABLE CADENCE",
    tagline: "Brick by brick, green square by green square.",
    gradient: ["#14331B", "#15803D", "#B9FF66"],
    accentColor: "#B9FF66",
  },
  "open-source-explorer": {
    id: "open-source-explorer",
    title: "The Open Source Explorer",
    emoji: "🚀",
    badge: "COMMUNITY CATALYST",
    tagline: "No repo is an island when you're in the ecosystem.",
    gradient: ["#0B2545", "#0284C7", "#00F5D4"],
    accentColor: "#00F5D4",
  },
  "project-architect": {
    id: "project-architect",
    title: "The Project Architect",
    emoji: "🏗️",
    badge: "FOUNDER ENERGY",
    tagline: "From blank README to shipped reality.",
    gradient: ["#3B1D0A", "#EA580C", "#FACC15"],
    accentColor: "#FACC15",
  },
  "weekend-warrior": {
    id: "weekend-warrior",
    title: "The Weekend Warrior",
    emoji: "⚡",
    badge: "SATURDAY SHIPPER",
    tagline: "While others brunch, you push to production.",
    gradient: ["#2E1065", "#7C3AED", "#FF2E93"],
    accentColor: "#FF2E93",
  },
  "dawn-shipper": {
    id: "dawn-shipper",
    title: "The Dawn Shipper",
    emoji: "🌅",
    badge: "FIRST-LIGHT CODER",
    tagline: "Shipping clean PRs before the first coffee cools.",
    gradient: ["#431407", "#F97316", "#FDE047"],
    accentColor: "#FDE047",
  },
  "polyglot-tinkerer": {
    id: "polyglot-tinkerer",
    title: "The Polyglot Tinkerer",
    emoji: "🧪",
    badge: "STACK SHIFTER",
    tagline: "One language was never going to be enough.",
    gradient: ["#042F2E", "#0D9488", "#A3E635"],
    accentColor: "#A3E635",
  },
  "merge-machine": {
    id: "merge-machine",
    title: "The Merge Machine",
    emoji: "🤝",
    badge: "PR & REVIEW ANCHOR",
    tagline: "Keeping teams unblocked and branches green.",
    gradient: ["#1E1B4B", "#4F46E5", "#38BDF8"],
    accentColor: "#38BDF8",
  },
};

export function computePersonality(params: {
  totals: WrappedData["totals"];
  calendar: ReturnType<typeof computeCalendarMetrics>;
  hourly: ReturnType<typeof computeHourlyMetrics>;
  languages: LanguageStat[];
  starterStats: ReturnType<typeof computeStarterVsFinisher>;
}): PersonalityResult {
  const { totals, calendar, hourly, languages, starterStats } = params;

  const nightLean = hourly.hasTimeData
    ? Math.min(100, Math.max(0, Math.round(50 + (hourly.nightPct - hourly.morningPct) * 0.9)))
    : 50;
  const clockLabel =
    nightLean >= 60 ? "Night Owl" : nightLean <= 40 ? "Early Bird" : "Daylight Balanced";

  const cadenceScore = Math.min(
    100,
    Math.max(10, Math.round(calendar.activeDaysPct * 0.7 + Math.min(calendar.longestStreak.count, 30))),
  );
  const cadenceLabel =
    cadenceScore >= 60 ? "Steady Metronome" : cadenceScore <= 35 ? "Sprint Bursts" : "Rhythmic";

  const externalRatio =
    totals.repositoriesContributedTo > 0
      ? totals.externalReposCount / Math.max(totals.repositoriesContributedTo, 1)
      : 0;
  const prImpactRatio =
    totals.totalContributions > 0
      ? (totals.pullRequests + totals.reviews) / Math.max(totals.totalContributions, 1)
      : 0;
  const focusScore = Math.min(
    100,
    Math.max(5, Math.round(externalRatio * 75 + prImpactRatio * 55)),
  );
  const focusLabel =
    focusScore >= 55 ? "Ecosystem Explorer" : focusScore <= 30 ? "Solo Architect" : "Hybrid Builder";

  const langSpread = languages.length;
  const topLangShare = languages[0]?.percentage ?? 100;
  const stackScore = Math.min(
    100,
    Math.max(10, Math.round((100 - topLangShare) * 0.8 + langSpread * 10)),
  );
  const stackLabel =
    stackScore >= 60 ? "Polyglot Explorer" : stackScore <= 35 ? "Deep Specialist" : "Versatile";

  const scores: Record<ArchetypeId, number> = {
    "night-owl": hourly.hasTimeData ? hourly.nightPct * 1.45 : 0,
    "dawn-shipper": hourly.hasTimeData ? hourly.morningPct * 1.4 : 0,
    "weekend-warrior":
      calendar.weekendPct >= 34 ? (calendar.weekendPct - 18) * 2.4 : calendar.weekendPct * 0.7,
    "consistent-builder":
      calendar.activeDaysPct * 1.1 + Math.min(calendar.longestStreak.count, 35) * 1.1,
    "open-source-explorer":
      Math.min(totals.externalReposCount, 20) * 3.5 + externalRatio * 65,
    "project-architect":
      Math.min(starterStats.createdIn2026Count, 12) * 5.5 +
      (1 - externalRatio) * 38 +
      Math.min(totals.totalStars, 200) * 0.1,
    "polyglot-tinkerer":
      langSpread >= 4 ? (100 - topLangShare) * 0.95 + langSpread * 8 : langSpread * 5,
    "merge-machine":
      prImpactRatio * 140 + Math.min(totals.pullRequests + totals.reviews, 250) * 0.2,
  };

  let bestId: ArchetypeId = "consistent-builder";
  let bestScore = -1;
  for (const [id, score] of Object.entries(scores) as Array<[ArchetypeId, number]>) {
    if (score > bestScore) {
      bestScore = score;
      bestId = id;
    }
  }

  const bp = PERSONALITIES[bestId];

  const receipts: string[] = [];
  if (hourly.hasTimeData) {
    if (bestId === "night-owl") receipts.push(`${hourly.nightPct}% commits after 9 PM`);
    else if (bestId === "dawn-shipper") receipts.push(`${hourly.morningPct}% morning commits`);
    else receipts.push(`Peak hour: ${hourly.peakLabel}`);
  }
  if (bestId === "weekend-warrior") {
    receipts.push(`${calendar.weekendPct}% weekend output`);
  } else {
    receipts.push(`${calendar.longestStreak.count}-day longest streak`);
  }
  if (bestId === "open-source-explorer") {
    receipts.push(`${totals.externalReposCount} external repos`);
  } else if (bestId === "merge-machine") {
    receipts.push(`${totals.pullRequests} PRs · ${totals.reviews} reviews`);
  } else if (bestId === "project-architect") {
    receipts.push(`${starterStats.createdIn2026Count} new 2026 repos`);
  } else {
    receipts.push(`${calendar.activeDays} active days`);
  }

  return {
    ...bp,
    receipts: receipts.slice(0, 3),
    dna: {
      clock: { label: clockLabel, score: nightLean, left: "Early Bird", right: "Night Owl" },
      cadence: { label: cadenceLabel, score: cadenceScore, left: "Burst", right: "Steady" },
      focus: { label: focusLabel, score: focusScore, left: "Architect", right: "Explorer" },
      stack: { label: stackLabel, score: stackScore, left: "Specialist", right: "Polyglot" },
    },
  };
}

export function computeAuraAndAlbum(params: {
  languages: LanguageStat[];
  personality: PersonalityResult;
  hourly: ReturnType<typeof computeHourlyMetrics>;
}): {
  aura: WrappedData["aura"];
  album: WrappedData["album"];
} {
  const { languages, personality, hourly } = params;
  const c1 = languages[0]?.color || "#B9FF66";
  const c2 = languages[1]?.color || "#FF2E93";
  const c3 = personality.accentColor || "#00F5D4";

  const moodWord1 =
    hourly.nightPct >= 40
      ? "Midnight"
      : hourly.morningPct >= 40
        ? "Sunrise"
        : "Neon";
  const moodWord2 =
    personality.id === "consistent-builder"
      ? "Momentum"
      : personality.id === "open-source-explorer"
        ? "Orbit"
        : personality.id === "weekend-warrior"
          ? "Voltage"
          : "Hyperfocus";

  const mainLang = languages[0]?.name || "Code";

  return {
    aura: {
      title: `${moodWord1} ${moodWord2}`,
      colors: [c1, c2, c3],
    },
    album: {
      title: `${moodWord1} ${mainLang} Vol. '26`,
    },
  };
}

/**
 * Shared assembly helper used by GraphQL, REST fallback, and sample decks.
 */
export function assembleWrappedData(params: {
  dataSource: WrappedData["dataSource"];
  profile: WrappedData["profile"];
  totals: WrappedData["totals"];
  totalContributions2025: number;
  calendar: ReturnType<typeof computeCalendarMetrics>;
  rawLanguages: Array<{ name: string; color?: string | null; bytes: number }>;
  sampledCommits: SampledCommit[];
  allRepos: RepoStat[];
  topRepos: RepoStat[];
}): WrappedData {
  const {
    dataSource,
    profile,
    totals,
    totalContributions2025,
    calendar,
    rawLanguages,
    sampledCommits,
    allRepos,
    topRepos,
  } = params;

  const languages = computeLanguageStats(rawLanguages);
  const hourly = computeHourlyMetrics(sampledCommits);
  const archeology = computeCommitArcheology(sampledCommits);
  const starterStats = computeStarterVsFinisher(allRepos);

  const personality = computePersonality({
    totals,
    calendar,
    hourly,
    languages,
    starterStats,
  });

  const { aura, album } = computeAuraAndAlbum({
    languages,
    personality,
    hourly,
  });

  const deltaPct =
    totalContributions2025 > 0
      ? Math.round(
          ((totals.totalContributions - totalContributions2025) /
            totalContributions2025) *
            100,
        )
      : null;

  return {
    dataSource,
    profile,
    totals,
    comparison2025: {
      totalContributions2025,
      deltaPct,
      isFirstYear: totalContributions2025 === 0,
      streak2025: calendar.streak2025,
      streakDelta: calendar.longestStreak.count - calendar.streak2025,
    },
    calendar: {
      activeDays: calendar.activeDays,
      activeDaysPct: calendar.activeDaysPct,
      longestStreak: calendar.longestStreak,
      longestDrought: calendar.longestDrought,
      busiestDay: calendar.busiestDay,
      monthlyStats: calendar.monthlyStats,
      mvpMonth: calendar.mvpMonth,
      weekdayCount: calendar.weekdayCount,
      weekendCount: calendar.weekendCount,
      weekdayPct: calendar.weekdayPct,
      weekendPct: calendar.weekendPct,
      favoriteDayOfWeek: calendar.favoriteDayOfWeek,
      weeks: calendar.weeks,
    },
    hourly,
    languages,
    repositories: {
      topRepo: topRepos[0] || null,
      topRepos,
      createdIn2026Count: starterStats.createdIn2026Count,
      maintainedCount: starterStats.maintainedCount,
      starterLabel: starterStats.starterLabel,
    },
    archeology,
    personality,
    aura,
    album,
  };
}
