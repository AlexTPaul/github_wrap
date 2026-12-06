import { getNextGithubToken } from "@/lib/github/tokens";
import {
  assembleWrappedData,
  computeCalendarMetrics,
  validateGithubUsername,
} from "@/lib/wrapped/calculators";
import type {
  ContributionDay,
  RepoStat,
  SampledCommit,
  WrappedData,
} from "@/types/wrapped";

export class GithubApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

const USER_WRAPPED_QUERY = `
  query UserWrapped(
    $username: String!,
    $from2026: DateTime!,
    $to2026: DateTime!,
    $from2025: DateTime!,
    $to2025: DateTime!
  ) {
    user(login: $username) {
      id
      login
      name
      avatarUrl(size: 400)
      followers {
        totalCount
      }
      repositories(first: 100, ownerAffiliations: [OWNER], orderBy: { field: PUSHED_AT, direction: DESC }) {
        totalCount
        nodes {
          name
          nameWithOwner
          description
          stargazerCount
          forkCount
          isFork
          isArchived
          createdAt
          pushedAt
          primaryLanguage {
            name
          }
          languages(first: 5, orderBy: { field: SIZE, direction: DESC }) {
            edges {
              size
              node {
                name
                color
              }
            }
          }
        }
      }
      repositoriesContributedTo(
        first: 100,
        contributionTypes: [COMMIT, ISSUE, PULL_REQUEST, PULL_REQUEST_REVIEW]
      ) {
        totalCount
        nodes {
          nameWithOwner
          owner {
            login
          }
        }
      }
      year2026: contributionsCollection(from: $from2026, to: $to2026) {
        totalCommitContributions
        totalPullRequestContributions
        totalIssueContributions
        totalPullRequestReviewContributions
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
            }
          }
        }
        commitContributionsByRepository(maxRepositories: 25) {
          contributions {
            totalCount
          }
          repository {
            name
            nameWithOwner
            description
            stargazerCount
            forkCount
            isFork
            isPrivate
            createdAt
            pushedAt
            owner {
              login
            }
            primaryLanguage {
              name
            }
          }
        }
        pullRequestContributionsByRepository(maxRepositories: 20) {
          repository {
            nameWithOwner
            owner {
              login
            }
          }
        }
      }
      year2025: contributionsCollection(from: $from2025, to: $to2025) {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
            }
          }
        }
      }
    }
  }
`;

async function fetchAvatarDataUrl(avatarUrl: string): Promise<string | null> {
  if (!avatarUrl) return null;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(avatarUrl, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) return null;
    const contentType = res.headers.get("content-type") || "image/png";
    const buf = await res.arrayBuffer();
    return `data:${contentType};base64,${Buffer.from(buf).toString("base64")}`;
  } catch {
    return null;
  }
}

function get2026CutoffDate(): string {
  const nowIso = new Date().toISOString().slice(0, 10);
  if (nowIso < "2026-01-01" || nowIso > "2026-12-31") return "2026-12-31";
  return nowIso;
}

async function sampleCommitsViaGraphql(params: {
  token: string;
  userId: string;
  repos: Array<{ owner: string; name: string; nameWithOwner: string }>;
  from2026: string;
  to2026: string;
}): Promise<SampledCommit[]> {
  const { token, userId, repos, from2026, to2026 } = params;
  if (repos.length === 0) return [];

  const targetRepos = repos.slice(0, 5);
  const repoFragments = targetRepos
    .map(
      (r, idx) => `
      repo${idx}: repository(owner: ${JSON.stringify(r.owner)}, name: ${JSON.stringify(r.name)}) {
        nameWithOwner
        defaultBranchRef {
          target {
            ... on Commit {
              history(first: 50, since: $from2026, until: $to2026, author: { id: $userId }) {
                nodes {
                  authoredDate
                  committedDate
                  messageHeadline
                  additions
                  deletions
                }
              }
            }
          }
        }
      }`,
    )
    .join("\n");

  const query = `
    query SampleCommits($userId: ID!, $from2026: GitTimestamp!, $to2026: GitTimestamp!) {
      ${repoFragments}
    }
  `;

  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "User-Agent": "github-wrapped-2026",
      },
      body: JSON.stringify({
        query,
        variables: { userId, from2026, to2026 },
      }),
    });

    if (!res.ok) return [];
    const data = (await res.json())?.data;
    if (!data) return [];

    const commits: SampledCommit[] = [];
    for (let i = 0; i < targetRepos.length; i++) {
      const repoNode = data[`repo${i}`];
      const historyNodes = repoNode?.defaultBranchRef?.target?.history?.nodes;
      if (!Array.isArray(historyNodes)) continue;
      for (const node of historyNodes) {
        if (!node) continue;
        commits.push({
          repo: repoNode.nameWithOwner || targetRepos[i].nameWithOwner,
          authoredDate: node.authoredDate || node.committedDate || "",
          committedDate: node.committedDate || node.authoredDate || "",
          messageHeadline: node.messageHeadline || "",
          additions: Number(node.additions || 0),
          deletions: Number(node.deletions || 0),
        });
      }
    }
    return commits;
  } catch {
    return [];
  }
}

async function fetchViaGraphql(
  username: string,
  token: string,
): Promise<WrappedData> {
  const from2026 = "2026-01-01T00:00:00Z";
  const to2026 = "2026-12-31T23:59:59Z";
  const from2025 = "2025-01-01T00:00:00Z";
  const to2025 = "2025-12-31T23:59:59Z";

  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "github-wrapped-2026",
    },
    body: JSON.stringify({
      query: USER_WRAPPED_QUERY,
      variables: { username, from2026, to2026, from2025, to2025 },
    }),
  });

  if (response.status === 401) {
    throw new GithubApiError("Invalid server GitHub token configuration.", 500);
  }
  if (response.status === 403 || response.status === 429) {
    throw new GithubApiError(
      "GitHub API rate limit reached. Please try again in a minute.",
      429,
    );
  }
  if (!response.ok) {
    throw new GithubApiError(
      `GitHub GraphQL error (${response.status}).`,
      response.status,
    );
  }

  const payload = await response.json();
  if (Array.isArray(payload?.errors) && payload.errors.length > 0) {
    const firstMsg: string = payload.errors[0]?.message || "";
    if (firstMsg.toLowerCase().includes("could not resolve to a user")) {
      throw new GithubApiError(
        `No GitHub user found for "@${username}" (organizations aren't supported).`,
        404,
      );
    }
    if (firstMsg.toLowerCase().includes("rate limit")) {
      throw new GithubApiError(
        "GitHub API rate limit reached. Please try again shortly.",
        429,
      );
    }
  }

  const user = payload?.data?.user;
  if (!user) {
    throw new GithubApiError(`GitHub user "@${username}" was not found.`, 404);
  }

  const days2026: ContributionDay[] = [];
  for (const w of user.year2026?.contributionCalendar?.weeks || []) {
    for (const d of w.contributionDays || []) {
      days2026.push({ date: d.date, count: d.contributionCount });
    }
  }

  const days2025: ContributionDay[] = [];
  for (const w of user.year2025?.contributionCalendar?.weeks || []) {
    for (const d of w.contributionDays || []) {
      days2025.push({ date: d.date, count: d.contributionCount });
    }
  }

  const calendar = computeCalendarMetrics(
    days2026,
    days2025,
    get2026CutoffDate(),
  );

  const rawLanguages: Array<{
    name: string;
    color?: string | null;
    bytes: number;
  }> = [];
  let totalStars = 0;

  const repoMap = new Map<string, RepoStat>();
  for (const r of user.repositories?.nodes || []) {
    if (!r) continue;
    totalStars += Number(r.stargazerCount || 0);

    if (!r.isFork && !r.isArchived) {
      for (const edge of r.languages?.edges || []) {
        if (edge?.node?.name && edge?.size) {
          rawLanguages.push({
            name: edge.node.name,
            color: edge.node.color,
            bytes: edge.size,
          });
        }
      }
    }

    repoMap.set(r.nameWithOwner, {
      name: r.name,
      nameWithOwner: r.nameWithOwner,
      description: r.description,
      stars: Number(r.stargazerCount || 0),
      forks: Number(r.forkCount || 0),
      commits2026: 0,
      primaryLanguage: r.primaryLanguage?.name || null,
      isOwnedByUser: true,
      isFork: Boolean(r.isFork),
      createdAt: r.createdAt,
      pushedAt: r.pushedAt,
    });
  }

  const externalOwners = new Set<string>();
  const loginLower = user.login.toLowerCase();

  for (const cRepo of user.year2026?.commitContributionsByRepository || []) {
    const r = cRepo?.repository;
    if (!r) continue;
    const isOwned = (r.owner?.login || "").toLowerCase() === loginLower;
    if (!isOwned) externalOwners.add(r.nameWithOwner);

    const existing = repoMap.get(r.nameWithOwner);
    const commits2026 = Number(cRepo.contributions?.totalCount || 0);
    if (existing) {
      existing.commits2026 = commits2026;
    } else {
      repoMap.set(r.nameWithOwner, {
        name: r.name,
        nameWithOwner: r.nameWithOwner,
        description: r.description,
        stars: Number(r.stargazerCount || 0),
        forks: Number(r.forkCount || 0),
        commits2026,
        primaryLanguage: r.primaryLanguage?.name || null,
        isOwnedByUser: isOwned,
        isFork: Boolean(r.isFork),
        createdAt: r.createdAt,
        pushedAt: r.pushedAt,
      });
    }
  }

  for (const prRepo of user.year2026?.pullRequestContributionsByRepository || []) {
    const r = prRepo?.repository;
    if (r && (r.owner?.login || "").toLowerCase() !== loginLower) {
      externalOwners.add(r.nameWithOwner);
    }
  }

  for (const ext of user.repositoriesContributedTo?.nodes || []) {
    if (ext?.owner?.login?.toLowerCase() !== loginLower && ext?.nameWithOwner) {
      externalOwners.add(ext.nameWithOwner);
    }
  }

  const allRepos = Array.from(repoMap.values());
  const topRepos = [...allRepos]
    .filter((r) => r.commits2026 > 0 || (r.isOwnedByUser && !r.isFork))
    .sort((a, b) =>
      b.commits2026 !== a.commits2026
        ? b.commits2026 - a.commits2026
        : b.stars - a.stars,
    )
    .slice(0, 5);

  const reposToSample = (user.year2026?.commitContributionsByRepository || [])
    .filter(
      (item: { repository?: { isPrivate?: boolean } }) =>
        item?.repository && !item.repository.isPrivate,
    )
    .sort(
      (
        a: { contributions?: { totalCount?: number } },
        b: { contributions?: { totalCount?: number } },
      ) =>
        (b.contributions?.totalCount || 0) - (a.contributions?.totalCount || 0),
    )
    .slice(0, 5)
    .map(
      (item: {
        repository: {
          name: string;
          nameWithOwner: string;
          owner?: { login?: string };
        };
      }) => ({
        owner:
          item.repository.owner?.login ||
          item.repository.nameWithOwner.split("/")[0],
        name: item.repository.name,
        nameWithOwner: item.repository.nameWithOwner,
      }),
    );

  const [sampledCommits, avatarDataUrl] = await Promise.all([
    sampleCommitsViaGraphql({
      token,
      userId: user.id,
      repos: reposToSample,
      from2026,
      to2026,
    }),
    fetchAvatarDataUrl(user.avatarUrl),
  ]);

  return assembleWrappedData({
    dataSource: "graphql",
    profile: {
      username: user.login,
      name: user.name || user.login,
      avatarUrl: user.avatarUrl,
      avatarDataUrl,
      followers: Number(user.followers?.totalCount || 0),
      publicRepos: Number(user.repositories?.totalCount || 0),
    },
    totals: {
      totalContributions: Number(
        user.year2026?.contributionCalendar?.totalContributions || 0,
      ),
      commits: Number(user.year2026?.totalCommitContributions || 0),
      pullRequests: Number(user.year2026?.totalPullRequestContributions || 0),
      issues: Number(user.year2026?.totalIssueContributions || 0),
      reviews: Number(user.year2026?.totalPullRequestReviewContributions || 0),
      repositoriesContributedTo: Number(
        user.repositoriesContributedTo?.totalCount || 0,
      ),
      externalReposCount: externalOwners.size,
      totalStars,
    },
    totalContributions2025: Number(
      user.year2025?.contributionCalendar?.totalContributions || 0,
    ),
    calendar,
    rawLanguages,
    sampledCommits,
    allRepos,
    topRepos,
  });
}

/**
 * Fallback when no GITHUB_TOKEN is configured: uses public GitHub REST endpoints.
 */
async function fetchViaPublicRestFallback(
  username: string,
): Promise<WrappedData> {
  const headers = {
    Accept: "application/vnd.github.v3+json",
    "User-Agent": "github-wrapped-2026",
  };

  const userRes = await fetch(
    `https://api.github.com/users/${encodeURIComponent(username)}`,
    { headers },
  );

  if (userRes.status === 404) {
    throw new GithubApiError(`GitHub user "@${username}" was not found.`, 404);
  }
  if (userRes.status === 403 || userRes.status === 429) {
    throw new GithubApiError(
      "Unauthenticated GitHub REST rate limit reached. Add GITHUB_TOKEN in .env.local or try a sample profile.",
      429,
    );
  }
  if (!userRes.ok) {
    throw new GithubApiError(`GitHub API error (${userRes.status}).`, userRes.status);
  }

  const user = await userRes.json();
  if (user.type !== "User") {
    throw new GithubApiError(
      `"@${username}" is an Organization, not a personal GitHub user.`,
      404,
    );
  }

  const [reposRes, eventsRes, avatarDataUrl] = await Promise.all([
    fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=pushed`,
      { headers },
    ),
    fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=100`,
      { headers },
    ),
    fetchAvatarDataUrl(user.avatar_url),
  ]);

  const reposJson = reposRes.ok ? await reposRes.json() : [];
  const eventsJson = eventsRes.ok ? await eventsRes.json() : [];

  const cutoff = get2026CutoffDate();
  const dayCounts = new Map<string, number>();
  const sampledCommits: SampledCommit[] = [];
  const repoEventCounts = new Map<string, number>();
  const externalRepos = new Set<string>();
  let prs = 0;
  let issues = 0;
  let reviews = 0;
  let commits = 0;

  if (Array.isArray(eventsJson)) {
    for (const ev of eventsJson) {
      const created: string = ev?.created_at || "";
      if (!created.startsWith("2026-")) continue;
      const dayKey = created.slice(0, 10);
      const repoName: string = ev?.repo?.name || "";
      if (
        repoName &&
        !repoName.toLowerCase().startsWith(`${user.login.toLowerCase()}/`)
      ) {
        externalRepos.add(repoName);
      }

      if (ev.type === "PushEvent") {
        const pushCommits = ev?.payload?.commits || [];
        const count = Math.max(1, pushCommits.length || ev?.payload?.size || 1);
        commits += count;
        dayCounts.set(dayKey, (dayCounts.get(dayKey) || 0) + count);
        if (repoName) {
          repoEventCounts.set(repoName, (repoEventCounts.get(repoName) || 0) + count);
        }
        for (const c of pushCommits) {
          sampledCommits.push({
            repo: repoName,
            authoredDate: created,
            committedDate: created,
            messageHeadline: (c.message || "").split("\n")[0],
            additions: 0,
            deletions: 0,
          });
        }
      } else if (ev.type === "PullRequestEvent") {
        prs += 1;
        dayCounts.set(dayKey, (dayCounts.get(dayKey) || 0) + 1);
      } else if (ev.type === "IssuesEvent") {
        issues += 1;
        dayCounts.set(dayKey, (dayCounts.get(dayKey) || 0) + 1);
      } else if (ev.type === "PullRequestReviewEvent") {
        reviews += 1;
        dayCounts.set(dayKey, (dayCounts.get(dayKey) || 0) + 1);
      }
    }
  }

  const days2026: ContributionDay[] = [];
  const startTs = Date.UTC(2026, 0, 1);
  const endTs = Date.parse(`${cutoff}T00:00:00Z`);
  for (let ts = startTs; ts <= endTs; ts += 86400000) {
    const date = new Date(ts).toISOString().slice(0, 10);
    days2026.push({ date, count: dayCounts.get(date) || 0 });
  }

  const calendar = computeCalendarMetrics(days2026, [], cutoff);

  const rawLanguages: Array<{ name: string; bytes: number }> = [];
  const allRepos: RepoStat[] = [];
  let totalStars = 0;

  if (Array.isArray(reposJson)) {
    for (const r of reposJson) {
      totalStars += Number(r.stargazers_count || 0);
      if (!r.fork && !r.archived && r.language) {
        rawLanguages.push({
          name: r.language,
          bytes: Math.max(100, Number(r.size || 100)),
        });
      }
      allRepos.push({
        name: r.name,
        nameWithOwner: r.full_name,
        description: r.description,
        stars: Number(r.stargazers_count || 0),
        forks: Number(r.forks_count || 0),
        commits2026: repoEventCounts.get(r.full_name) || 0,
        primaryLanguage: r.language || null,
        isOwnedByUser: true,
        isFork: Boolean(r.fork),
        createdAt: r.created_at,
        pushedAt: r.pushed_at,
      });
    }
  }

  const topRepos = [...allRepos]
    .filter((r) => !r.isFork)
    .sort((a, b) =>
      b.commits2026 !== a.commits2026
        ? b.commits2026 - a.commits2026
        : b.stars - a.stars,
    )
    .slice(0, 5);

  return assembleWrappedData({
    dataSource: "rest-limited",
    profile: {
      username: user.login,
      name: user.name || user.login,
      avatarUrl: user.avatar_url,
      avatarDataUrl,
      followers: Number(user.followers || 0),
      publicRepos: Number(user.public_repos || 0),
    },
    totals: {
      totalContributions: commits + prs + issues + reviews,
      commits,
      pullRequests: prs,
      issues,
      reviews,
      repositoriesContributedTo: repoEventCounts.size + externalRepos.size,
      externalReposCount: externalRepos.size,
      totalStars,
    },
    totalContributions2025: 0,
    calendar,
    rawLanguages,
    sampledCommits,
    allRepos,
    topRepos,
  });
}

export async function fetchGithubWrapped(
  rawUsername: string,
): Promise<WrappedData> {
  const username = rawUsername.trim();
  if (!validateGithubUsername(username)) {
    throw new GithubApiError(
      "Please enter a valid GitHub username (letters, numbers, single hyphens, up to 39 chars).",
      400,
    );
  }

  const token = getNextGithubToken();
  if (token) {
    return fetchViaGraphql(username, token);
  }
  return fetchViaPublicRestFallback(username);
}
