let tokenIndex = 0;

/**
 * Picks the next configured GitHub token in round-robin order, or null if none are set.
 */
export function getNextGithubToken(): string | null {
  const raw = process.env.GITHUB_TOKENS || process.env.GITHUB_TOKEN || "";
  const tokens = raw
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
  if (tokens.length === 0) return null;
  const token = tokens[tokenIndex % tokens.length];
  tokenIndex = (tokenIndex + 1) % tokens.length;
  return token;
}
