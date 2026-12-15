# CLAUDE.md

## Handover (read first)

**State (2026-12-15):** Teasel is built and live at teasel.vercel.app. Production deploys from `main` on every push. The old template, its baseline tag, its branch and its captures were removed on the owner's instruction; nothing of the old version remains outside git history.

Project records are in `docs/revamp/` (DECISIONS.md, DIRECTION.md, BRAND.md, DESIGN.md, COPY.md, IMAGES.md). Image masters are in `docs/revamp/images/masters/` (git ignored).

**ChatGPT gotchas:** other sessions share the account, and a hidden draft in the composer can merge into your prompt, so always clear the box (cmd+a, Delete) before typing. Temporary chats cannot generate images. Save images by fetching the newest `img[alt^="Generated image"]` blob and clicking a download link, then move them from ~/Downloads.

**Gotchas:**
- **Logo:** wordmark only, with the favicon built from its first letter.
- **Images:** grade and export with `scripts/revamp/export-images.sh <master> <public path> [width] [quality]`, then `npm run images:manifest`.
- **Commits:** stage files by explicit path, never `git add -A`. Never stage AGENTS.md.
- **Captures:** `node scripts/revamp/capture.mjs --base <url> --out <dir> --widths 390,1440 --states`. Accessibility: `node scripts/revamp/axe-audit.mjs`.

## Project

- **Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4 (tokens in `app/globals.css` under `@theme`), and next/font. Smooth scroll is Lenis; other motion is CSS plus small client components in `components/motion` and `components/ui`.
- **Commands:** `npm run dev`, `npm run build`, `npm run lint`, `npm run typecheck`.
- **Content:** typed data in `data/` (products, articles, lookbook, site). Pages are in `app/(site)/`, the 404 is `app/not-found.tsx`, and the newsletter endpoint is `app/api/newsletter/route.ts`.
- **Environment variables:** see `.env.example`. No secrets are required.
- **Breakpoints:** phone below 810 px, tablet 810 to 1199 px, desktop 1200 px and up. Content sits in a centred 1440 px frame (`.frame`).
- **Writing rules for copy:** sentence case, no em or en dashes, no arrow glyphs after links, no lorem ipsum.
