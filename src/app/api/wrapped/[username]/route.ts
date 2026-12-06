import { NextRequest, NextResponse } from "next/server";
import { fetchGithubWrapped, GithubApiError } from "@/lib/github/client";
import { getCachedWrapped, setCachedWrapped } from "@/lib/wrapped/cache";
import { validateGithubUsername } from "@/lib/wrapped/calculators";
import { getDemoWrapped } from "@/lib/wrapped/demos";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ username: string }> },
) {
  const { username } = await context.params;
  const cleanUsername = decodeURIComponent(username || "").trim();
  const useDemo = request.nextUrl.searchParams.get("demo") === "1";

  if (useDemo) {
    const demo = getDemoWrapped(cleanUsername);
    if (demo) {
      return NextResponse.json(demo, { status: 200 });
    }
  }

  if (!validateGithubUsername(cleanUsername)) {
    return NextResponse.json(
      {
        error:
          "Invalid GitHub username. Use 1–39 letters, numbers, or single hyphens.",
      },
      { status: 400 },
    );
  }

  const cached = getCachedWrapped(cleanUsername);
  if (cached) {
    return NextResponse.json(cached, {
      status: 200,
      headers: { "X-Wrapped-Cache": "HIT" },
    });
  }

  try {
    const data = await fetchGithubWrapped(cleanUsername);
    setCachedWrapped(cleanUsername, data);
    return NextResponse.json(data, {
      status: 200,
      headers: { "X-Wrapped-Cache": "MISS" },
    });
  } catch (error) {
    if (error instanceof GithubApiError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status },
      );
    }
    const message =
      error instanceof Error ? error.message : "Failed to fetch GitHub Wrapped.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
