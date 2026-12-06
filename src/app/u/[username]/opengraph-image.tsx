import { ImageResponse } from "next/og";
import { getDemoWrapped } from "@/lib/wrapped/demos";
import { getCachedWrapped } from "@/lib/wrapped/cache";

export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OgImage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const clean = decodeURIComponent(username);
  const cached = getCachedWrapped(clean) || getDemoWrapped(clean);

  const personalityTitle = cached?.personality.title || "Developer Wrapped";
  const totalContribs = cached
    ? cached.totals.totalContributions.toLocaleString()
    : "2026";
  const topLang = cached?.languages[0]?.name || "Code";

  const subtitle = cached
    ? `${totalContribs} contributions · Top language: ${topLang}`
    : `Unwrap @${clean}'s 2026 commits, streaks & Developer Personality`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          backgroundImage:
            "linear-gradient(135deg, #0A0A0F 0%, #2B1055 55%, #FF2E93 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              backgroundColor: "#B9FF66",
              color: "#000000",
              padding: "10px 22px",
              borderRadius: "999px",
              fontSize: "24px",
              fontWeight: 800,
            }}
          >
            GITHUB WRAPPED 2026
          </div>
          <div style={{ display: "flex", fontSize: "28px", opacity: 0.85 }}>
            {`@${clean}`}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "68px",
              fontWeight: 900,
              lineHeight: 1.05,
            }}
          >
            {personalityTitle}
          </div>
          <div style={{ display: "flex", fontSize: "30px", color: "#E2E8F0" }}>
            {subtitle}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "18px",
            fontSize: "22px",
            color: "#B9FF66",
            fontWeight: 700,
          }}
        >
          <span>10 Interactive Story Slides</span>
          <span>·</span>
          <span>Dev DNA Breakdown</span>
          <span>·</span>
          <span>PNG Export</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
