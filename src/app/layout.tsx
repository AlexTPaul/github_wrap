import type { Metadata } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/700.css";
import "@fontsource/jetbrains-mono/800.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),
  title: "GitHub Wrapped 2026 — Your Year in Code",
  description:
    "Unwrap your 2026 GitHub story. Username-only, Spotify Wrapped style interactive slides, Developer Personality card, and instant PNG export.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-obsidian font-sans text-white antialiased selection:bg-acid selection:text-black">
        {children}
      </body>
    </html>
  );
}
