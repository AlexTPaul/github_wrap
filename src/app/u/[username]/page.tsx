import type { Metadata } from "next";
import { WrappedLoader } from "@/components/wrapped/WrappedLoader";

interface PageProps {
  params: Promise<{ username: string }>;
  searchParams: Promise<{ demo?: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { username } = await params;
  const clean = decodeURIComponent(username);
  return {
    title: `@${clean}'s 2026 GitHub Wrapped`,
    description: `Explore @${clean}'s 2026 commits, streaks, top languages, and Developer Personality card.`,
  };
}

export default async function UserWrappedPage({
  params,
  searchParams,
}: PageProps) {
  const { username } = await params;
  const query = await searchParams;
  const clean = decodeURIComponent(username);
  const isDemo = query?.demo === "1";

  return <WrappedLoader username={clean} isDemo={isDemo} />;
}
