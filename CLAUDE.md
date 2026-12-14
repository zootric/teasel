# CLAUDE.md

## Handover (read first)

**State (2026-12-14):** Stage A of the revamp is complete. The site is still the faithful copy of the source furniture template, unchanged apart from a Next.js security patch (16.4.2 to 16.4.6). Everything for Stage B is in `docs/revamp/`:

| File | What it is |
| --- | --- |
| `PLAN.md` | Agent Gate, the phase plan, parallel streams, the 113-slot image list, copy budgets, open questions |
| `AUDIT.md` | Deep audit through every role, plus the quality bar (section 10) |
| `PARITY.md` | The row-by-row checklist that proves nothing was lost and nothing of the source remains |
| `DECISIONS.md` | Calls made so far and why |
| `slots.json` | Machine-readable image slot list |
| `audit/` | Captures of the current site at 390 and 1440 |

**Stage B progress (2026-12-14, owner's Mac):** preflight passed (Claude in Chrome and ChatGPT image generation work). `source-baseline` is a real tag, `main` is the GitHub default (DECISIONS.md D-010). Phase 2 is at the owner gate: names in `NAMES.md` (Teasel, Kestin, Oskel), collection "Common Ground" in `COLLECTION.md`, three directions in `DIRECTIONS.md` with boards in `directions/board-{a,b,c}.html` built from 12 real ChatGPT images (review log in `directions/PROMPTS.md`), and the measured feeling profile in `AUDIT.md` section 11. **Next:** wait for the owner's pick of one name and one direction, record it in `DIRECTION.md`, then Phases 3 and 4 in parallel.

**ChatGPT gotchas:** other sessions share the account, and a hidden draft in the composer can merge into your prompt, so always clear the box (cmd+a, Delete) before typing. Temporary chats cannot generate images. Save images by fetching the `img[alt^="Generated image"]` blob and clicking a download link, then move them from ~/Downloads; never pick the last `img` on the page (ChatGPT appends suggestion images).

**Rule: Stage B runs only on the owner's computer,** with Claude in Chrome and ChatGPT working. Never run Stage B in a cloud session: design work without real image generation produces a downgrade.

**What Stage B must do first:**
1. `git checkout main && git pull`, then convert the `source-baseline` branch into a tag (commands in DECISIONS.md, D-002). Tags could not be pushed from the cloud session.
2. Read `docs/revamp/PLAN.md`, then `AUDIT.md` section 10 (the quality bar), then `PARITY.md`.
3. Preflight: confirm the Claude in Chrome tools load, and open one ChatGPT tab to confirm image generation works. If either fails, stop and report.
4. Check which skills are installed (PLAN.md section 1). Stage A's container had none of the design or GSAP skills.
5. Start Phase 2: name long list and shortlist, plus 3 directions with real ChatGPT images. Then **wait for the owner to pick a name and a direction.** That is the only approval gate.

**Gotchas:**
- **Branches:** `main` was created in Stage A. Repo is `zootric/teasel`, Vercel project `teasel` at teasel.vercel.app (D-019). Vercel production still deploys from `claude/blissful-gauss-8ua28l` until the owner points it at `main`, and the GitHub default branch may still be that branch (DECISIONS.md, D-008).
- **Baseline:** `source-baseline` = the untouched copy at `52d7778`. It exists on the remote as a branch until Stage B makes it a tag. Run it beside the new site with a worktree (DECISIONS.md, D-002) for every side-by-side.
- **Internal files:** `docs/revamp/` and `scripts/revamp/` name the source on purpose and must never ship in the sold version. The sold version needs a fresh repository or squashed history, and only with owner approval (D-004).
- **Logo:** the source logo is **wordmark only.** The new logo must be wordmark only too, with the favicon built from its first letter (no invented icon).
- **No live 3D:** the source has no WebGL, canvas or 3D models. Its "3D look" is rendered photography.
- **Images:** the source photos include two with photographer watermarks, and many product photos that do not show the product. The new set must fix both (PLAN.md, Phase 5).
- **Commits:** stage files by explicit path, never `git add -A`. Commit and push to `main` at the end of each phase.
- **Captures:** `node scripts/revamp/capture.mjs --base <url> --out <dir> --widths 390,1440 --states` (run `npx playwright install chromium` once on a new machine).

## Project

- **Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4 (tokens in `app/globals.css` under `@theme`), and next/font. No animation library: motion is CSS plus small client components in `components/ui`.
- **Commands:** `npm run dev`, `npm run build`, `npm run lint`, `npm run typecheck`.
- **Content:** typed data in `data/` (products, articles, lookbook, site). Pages are in `app/(site)/`, the 404 is `app/not-found.tsx`, and the newsletter endpoint is `app/api/newsletter/route.ts`.
- **Environment variables:** see `.env.example`. No secrets are required.
- **Breakpoints:** phone below 810 px, tablet 810 to 1199 px, desktop 1200 px and up. Content sits in a centred 1440 px frame (`.frame`).
- **Writing rules for copy:** sentence case, no em or en dashes, no arrow glyphs after links, no lorem ipsum.
