# GitHub Wrapped 2026

A username-only, Spotify Wrapped–style interactive 10-slide year-in-review for GitHub developers.

## Features
- **Zero-Login Username Lookup** — Enter any GitHub handle or try instant sample decks (`maya-builds`, `alex-oss`, `sam-weekends`).
- **10 Interactive Story Slides** — Tap-to-advance 9:16 story cards with keyboard navigation, auto-advance progress bars, and optional Web Audio synth chimes.
- **Year-over-Year & Coding Eras** — 2025 vs. 2026 growth comparison, Jan–Dec waveform, MVP Month, Longest Streak, and Longest "Touch-Grass" break.
- **24-Hour Clock & Commit Archeology** — Peak coding hour in local commit timezone, `+`/`−` line balance, biggest/shortest commits, and Chaos Score.
- **Collectible Developer Personality Card** — 8 archetypes (*The Night Owl*, *The Consistent Builder*, *The Open Source Explorer*, *The Project Architect*, *The Weekend Warrior*, and more) with 4-axis Dev DNA + Proof Receipts.
- **1-Click PNG Export & Shareable URL** — Download standalone PNGs of your Personality Card or 2026 Aura Album Summary, plus dynamic `/u/[username]` Open Graph images.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables (recommended for full GitHub GraphQL stats, streaks, and 2025 comparison):
   ```bash
   cp .env.example .env.local
   ```
   Add one or more comma-separated GitHub Personal Access Tokens to `GITHUB_TOKENS` (no special scopes are needed for public profiles). Without a token, the app still runs using public REST fallback + instant sample decks.
3. Start the development server:
   ```bash
   npm run dev
   ```

## Scripts
- `npm run dev` — Start local dev server
- `npm run build` — Production build
- `npm run typecheck` — Run TypeScript compiler check
- `npm run lint` — Run ESLint
- `npm test` — Run calculator unit tests
