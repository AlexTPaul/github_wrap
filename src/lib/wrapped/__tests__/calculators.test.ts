import assert from "node:assert/strict";
import test from "node:test";
import {
  computeCalendarMetrics,
  computeCommitArcheology,
  computeHourlyMetrics,
  computeLanguageStats,
  computePersonality,
  computeStarterVsFinisher,
  extractLocalHour,
  validateGithubUsername,
} from "../calculators.ts";
import type { ContributionDay, RepoStat, SampledCommit } from "../../../types/wrapped.ts";

test("validateGithubUsername enforces GitHub rules", () => {
  assert.equal(validateGithubUsername("torvalds"), true);
  assert.equal(validateGithubUsername("sunith-vs"), true);
  assert.equal(validateGithubUsername("a"), true);
  assert.equal(validateGithubUsername("-bad"), false);
  assert.equal(validateGithubUsername("bad-"), false);
  assert.equal(validateGithubUsername("bad--name"), false);
  assert.equal(validateGithubUsername(""), false);
});

test("extractLocalHour preserves author local timezone offset", () => {
  assert.equal(extractLocalHour("2026-10-14T23:41:02+05:30"), 23);
  assert.equal(extractLocalHour("2026-10-14T02:15:00-08:00"), 2);
  assert.equal(extractLocalHour("2026-10-14T09:00:00Z"), 9);
});

test("computeCalendarMetrics computes streak, drought, MVP month, and weekend split", () => {
  const days2026: ContributionDay[] = [
    { date: "2026-01-01", count: 0 },
    { date: "2026-01-02", count: 3 },
    { date: "2026-01-03", count: 5 }, // Saturday
    { date: "2026-01-04", count: 4 }, // Sunday
    { date: "2026-01-05", count: 0 },
    { date: "2026-01-06", count: 0 },
    { date: "2026-01-07", count: 0 },
    { date: "2026-01-08", count: 2 },
    { date: "2026-02-10", count: 10 },
  ];
  const days2025: ContributionDay[] = [
    { date: "2025-05-01", count: 2 },
    { date: "2025-05-02", count: 1 },
  ];

  const metrics = computeCalendarMetrics(days2026, days2025, "2026-02-15");
  assert.equal(metrics.longestStreak.count, 3);
  assert.equal(metrics.longestStreak.startDate, "2026-01-02");
  assert.equal(metrics.longestStreak.endDate, "2026-01-04");
  assert.equal(metrics.longestDrought.count, 3);
  assert.equal(metrics.longestDrought.startDate, "2026-01-05");
  assert.equal(metrics.busiestDay.date, "2026-02-10");
  assert.equal(metrics.busiestDay.count, 10);
  assert.equal(metrics.mvpMonth.month, "Jan");
  assert.equal(metrics.weekendCount, 9);
  assert.equal(metrics.weekdayCount, 15);
  assert.equal(metrics.streak2025, 2);
});

test("computeLanguageStats aggregates top languages by bytes", () => {
  const langs = computeLanguageStats([
    { name: "TypeScript", bytes: 600 },
    { name: "TypeScript", bytes: 200 },
    { name: "Rust", bytes: 200 },
  ]);
  assert.equal(langs.length, 2);
  assert.equal(langs[0].name, "TypeScript");
  assert.equal(langs[0].percentage, 80);
  assert.equal(langs[1].name, "Rust");
  assert.equal(langs[1].percentage, 20);
});

test("computeHourlyMetrics and computeCommitArcheology extract night-owl and fix stats", () => {
  const commits: SampledCommit[] = [
    {
      repo: "u/a",
      authoredDate: "2026-06-01T23:10:00+05:30",
      committedDate: "2026-06-01T23:10:00+05:30",
      messageHeadline: "fix: null pointer in cache",
      additions: 120,
      deletions: 30,
    },
    {
      repo: "u/a",
      authoredDate: "2026-06-02T01:45:00+05:30",
      committedDate: "2026-06-02T01:45:00+05:30",
      messageHeadline: "wip ✨",
      additions: 10,
      deletions: 2,
    },
  ];

  const hourly = computeHourlyMetrics(commits);
  assert.equal(hourly.hasTimeData, true);
  assert.equal(hourly.nightPct, 100);

  const arch = computeCommitArcheology(commits);
  assert.equal(arch.fixCount, 1);
  assert.equal(arch.wipCount, 1);
  assert.equal(arch.emojiCount, 1);
  assert.equal(arch.totalAdditions, 130);
  assert.equal(arch.totalDeletions, 32);
  assert.equal(arch.shortestCommit?.message, "wip ✨");
});

test("computePersonality selects Night Owl when night commit share dominates", () => {
  const calendar = computeCalendarMetrics(
    [
      { date: "2026-03-01", count: 4 },
      { date: "2026-03-02", count: 3 },
    ],
    [],
    "2026-03-10",
  );
  const hourly = computeHourlyMetrics([
    {
      repo: "u/r",
      authoredDate: "2026-03-01T23:30:00Z",
      committedDate: "2026-03-01T23:30:00Z",
      messageHeadline: "feat: midnight shipping",
      additions: 50,
      deletions: 10,
    },
    {
      repo: "u/r",
      authoredDate: "2026-03-02T01:15:00Z",
      committedDate: "2026-03-02T01:15:00Z",
      messageHeadline: "fix: polish",
      additions: 10,
      deletions: 5,
    },
  ]);

  const repos: RepoStat[] = [
    {
      name: "r",
      nameWithOwner: "u/r",
      description: null,
      stars: 10,
      forks: 1,
      commits2026: 20,
      primaryLanguage: "TypeScript",
      isOwnedByUser: true,
      isFork: false,
      createdAt: "2026-01-10T00:00:00Z",
      pushedAt: "2026-03-02T01:15:00Z",
    },
  ];

  const personality = computePersonality({
    totals: {
      totalContributions: 7,
      commits: 7,
      pullRequests: 0,
      issues: 0,
      reviews: 0,
      repositoriesContributedTo: 1,
      externalReposCount: 0,
      totalStars: 10,
    },
    calendar,
    hourly,
    languages: [
      {
        name: "TypeScript",
        color: "#3178C6",
        bytes: 1000,
        percentage: 100,
        genreTag: "Strict-Type Synthwave",
      },
    ],
    starterStats: computeStarterVsFinisher(repos),
  });

  assert.equal(personality.id, "night-owl");
  assert.equal(personality.emoji, "🌙");
  assert.equal(personality.dna.clock.label, "Night Owl");
});

test("computePersonality does not let moderate PR volume override strong Night Owl signal", () => {
  const calendar = computeCalendarMetrics(
    [
      { date: "2026-04-01", count: 8 },
      { date: "2026-04-02", count: 6 },
      { date: "2026-04-03", count: 5 },
    ],
    [],
    "2026-04-10",
  );
  const hourly = computeHourlyMetrics([
    {
      repo: "u/r",
      authoredDate: "2026-04-01T23:50:00Z",
      committedDate: "2026-04-01T23:50:00Z",
      messageHeadline: "feat: late build",
      additions: 100,
      deletions: 10,
    },
  ]);

  const personality = computePersonality({
    totals: {
      totalContributions: 1500,
      commits: 1365,
      pullRequests: 65,
      issues: 30,
      reviews: 40,
      repositoriesContributedTo: 12,
      externalReposCount: 2,
      totalStars: 500,
    },
    calendar,
    hourly,
    languages: [
      {
        name: "TypeScript",
        color: "#3178C6",
        bytes: 10000,
        percentage: 100,
        genreTag: "Strict-Type Synthwave",
      },
    ],
    starterStats: { createdIn2026Count: 2, maintainedCount: 2, starterLabel: "Steady Maintainer" },
  });

  assert.equal(personality.id, "night-owl");
});
