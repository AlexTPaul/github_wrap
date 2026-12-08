<div align="center">
  <img src="public/logo.png" alt="GitHub Wrapped 2026 Logo" width="76" height="76" />
  <h1>GitHub Wrapped 2026</h1>
  <p><strong>Your year in commits, unwrapped.</strong></p>
  <p>
    A zero-login, username-only 10-slide year-in-review for GitHub developers.
  </p>
</div>

<p align="center">
  <img src="docs/images/landing-page.jpg" alt="GitHub Wrapped 2026 Landing Page" width="100%" />
</p>

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/images/story-slides.jpg" alt="Interactive 9:16 Story Slides" />
    </td>
    <td align="center" width="50%">
      <img src="docs/images/summary-poster.jpg" alt="Shareable Summary Poster" />
    </td>
  </tr>
</table>

## Features
- **Zero-Login Lookup:** Enter any public GitHub username or try sample decks (`maya-builds`, `alex-oss`, `sam-weekends` via `?demo=1`).
- **10 Interactive Slides:** Tap, swipe, or use keyboard arrows to explore your 2026 output, 2025 comparison, streaks, Touch-Grass breaks, peak coding hours, top languages, flagship repos, and commit archeology.
- **Developer Personality & Dev DNA:** Unlock 1 of 8 archetypes paired with a 4-axis Dev DNA breakdown.
- **PNG Export & Share Cards:** Export your summary poster as a 2× PNG (`html-to-image`) and share `/u/[username]` links with dynamic Open Graph previews.
- **GraphQL + REST Fallback:** Uses GitHub GraphQL with `GITHUB_TOKENS` for full-year data, or falls back automatically to public REST endpoints.

## Built With
Next.js 15 · React 19 · TypeScript · Tailwind CSS · Framer Motion · `html-to-image` · `canvas-confetti`

## Quick Start

```bash
npm install
cp .env.example .env.local   # Optional: add GITHUB_TOKENS for full GraphQL stats
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

**Scripts:** `npm run dev` · `npm run build` · `npm run lint` · `npm run typecheck` · `npm test`

---

<p align="center">
  Built by <a href="https://github.com/AlexTPaul">@AlexTPaul</a>
</p>
