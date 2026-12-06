export type ArchetypeId =
  | "night-owl"
  | "consistent-builder"
  | "open-source-explorer"
  | "project-architect"
  | "weekend-warrior"
  | "dawn-shipper"
  | "polyglot-tinkerer"
  | "merge-machine";

export interface ContributionDay {
  date: string;
  count: number;
}

export interface MonthlyStat {
  monthIndex: number; // 0-11
  month: string; // "Jan" .. "Dec"
  fullMonth: string; // "January" .. "December"
  count: number;
}

export interface LanguageStat {
  name: string;
  color: string;
  bytes: number;
  percentage: number;
  genreTag: string;
}

export interface RepoStat {
  name: string;
  nameWithOwner: string;
  description: string | null;
  stars: number;
  forks: number;
  commits2026: number;
  primaryLanguage: string | null;
  isOwnedByUser: boolean;
  isFork: boolean;
  createdAt: string;
  pushedAt: string;
}

export interface SampledCommit {
  repo: string;
  authoredDate: string;
  committedDate: string;
  messageHeadline: string;
  additions: number;
  deletions: number;
}

export interface DnaAxis {
  label: string;
  /** 0..100 where <50 leans left trait and >=50 leans right trait */
  score: number;
  left: string;
  right: string;
}

export interface PersonalityResult {
  id: ArchetypeId;
  title: string;
  emoji: string;
  badge: string;
  tagline: string;
  gradient: [string, string, string];
  accentColor: string;
  receipts: string[];
  dna: {
    clock: DnaAxis;
    cadence: DnaAxis;
    focus: DnaAxis;
    stack: DnaAxis;
  };
}

export interface WrappedData {
  dataSource: "graphql" | "rest-limited" | "demo";
  profile: {
    username: string;
    name: string;
    avatarUrl: string;
    avatarDataUrl: string | null;
    followers: number;
    publicRepos: number;
  };
  totals: {
    totalContributions: number;
    commits: number;
    pullRequests: number;
    issues: number;
    reviews: number;
    repositoriesContributedTo: number;
    externalReposCount: number;
    totalStars: number;
  };
  comparison2025: {
    totalContributions2025: number;
    deltaPct: number | null;
    isFirstYear: boolean;
    streak2025: number;
    streakDelta: number;
  };
  calendar: {
    activeDays: number;
    activeDaysPct: number;
    longestStreak: {
      count: number;
      startDate: string | null;
      endDate: string | null;
    };
    longestDrought: {
      count: number;
      startDate: string | null;
      endDate: string | null;
    };
    busiestDay: {
      date: string | null;
      count: number;
    };
    monthlyStats: MonthlyStat[];
    mvpMonth: MonthlyStat;
    weekdayCount: number;
    weekendCount: number;
    weekdayPct: number;
    weekendPct: number;
    favoriteDayOfWeek: string;
    weeks: Array<{
      days: Array<{
        date: string;
        count: number;
        level: number;
      }>;
    }>;
  };
  hourly: {
    distribution: number[];
    peakHour: number;
    peakLabel: string;
    nightPct: number;
    morningPct: number;
    afternoonPct: number;
    eveningPct: number;
    hasTimeData: boolean;
  };
  languages: LanguageStat[];
  repositories: {
    topRepo: RepoStat | null;
    topRepos: RepoStat[];
    createdIn2026Count: number;
    maintainedCount: number;
    starterLabel: string;
  };
  archeology: {
    sampledCommitCount: number;
    totalAdditions: number;
    totalDeletions: number;
    biggestCommit: {
      message: string;
      repo: string;
      additions: number;
      deletions: number;
    } | null;
    shortestCommit: {
      message: string;
      repo: string;
    } | null;
    fixCount: number;
    wipCount: number;
    emojiCount: number;
    topKeywords: Array<{ word: string; count: number }>;
    chaosScore: number;
    chaosLabel: string;
  };
  personality: PersonalityResult;
  aura: {
    title: string;
    colors: [string, string, string];
  };
  album: {
    title: string;
  };
}
