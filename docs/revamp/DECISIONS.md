# Decisions log

Decisions made without owner approval, because the brief lets the team decide everything except the direction and name pick, money, uncertain legal points and history rewrites. Each entry gives the call, the reason and how to reverse it.

## D-001 Stage A runs in the cloud and stops before design (2026-12-14)

The session runs in a cloud container without the Claude in Chrome tools, so per the brief this is Stage A. No visual direction, screen, image or stand-in artwork was produced. Stage B runs only on the owner's computer.

## D-002 Baseline tag (2026-12-14)

The baseline is commit `52d7778` ("Match the reference on wide screens and add scroll-in reveals"), the last commit of the faithful copy, before any Stage A change.

- An annotated tag `source-baseline` was created locally. **The cloud session's git proxy refused to push tags** ("remote end hung up" on every attempt), while branch pushes worked.
- As a fallback, a **branch** named `source-baseline` was pushed at the same commit. The original is safe on the remote either way.
- **First Stage B task on the owner's machine:** turn it into a real tag, then remove the branch so the name is not ambiguous:

```
git fetch origin
git tag -a source-baseline origin/source-baseline -m "Faithful copy before the revamp"
git push origin refs/tags/source-baseline
git push origin --delete source-baseline        # removes the branch, keeps the tag
```

Run the baseline beside the new site with:

```
git worktree add ../furniture-source-baseline source-baseline
cd ../furniture-source-baseline && npm ci && npx next build && npx next start -p 3001
```

## D-003 Next.js security patch after the baseline (2026-12-14)

`npm audit` flagged next 16.0.0 to 16.4.4 with seven moderate advisories, fixed in 16.4.5+. The build tooling also printed an upgrade notice. Next is bumped to 16.4.6 (same minor, patch only) after the baseline tag, so the baseline stays exactly reproducible while `main` is patched. Reverse with `npm i next@16.4.2 eslint-config-next@16.4.2`. This is not recommended.

## D-004 Internal docs never ship; the sold version needs clean history (2026-12-14)

`docs/revamp/` (AUDIT, PARITY, PLAN, slot list, audit captures) and `scripts/revamp/` name and show the source on purpose, so the team can prove parity and the absence of traces. They are internal and must be excluded from the sold Original. Every commit before the revamp also contains the source site. The sold version must therefore ship from a fresh repository, or from a squashed history, that contains only the finished Original. **This needs explicit owner approval; never rewrite history without it.**

## D-005 Image slot rule for product main shots (2026-12-14)

The source shows a product's main photo in up to four contexts: shop card, product hero, home collection card and related card. The new site keeps **one main image per product** for its own listing contexts (it is that product's identity, not a second slot). Every other slot gets a unique image. Even with this rule the site needs 113 distinct images, against the source's 94 unique, so richness goes up. If the owner wants a distinct crop or photo per context, add 4 to 27 slots in IMAGES.md.

## D-006 Foldable width for audits (2026-12-14)

690 x 829 CSS px stands in for a Galaxy Z Fold-class inner screen in portrait. Stage B may add a second foldable width (for example 884 x 1104, a Pixel Fold-class inner screen) if the chosen layout changes there.

## D-007 Playwright as a dev dependency (2026-12-14)

`playwright` is added to devDependencies so `scripts/revamp/capture.mjs` and `image-inventory.mjs` run on any machine. Run `npx playwright install chromium` once on a new machine. It has no runtime impact and can be removed from the sold repository along with `scripts/revamp/`.

## D-008 Branches (2026-12-14)

When Stage A started, the remote had a single branch, `claude/blissful-gauss-8ua28l`. It was also the branch Vercel deploys to production (project `furniture`, domain `furniture-xi-ruddy.vercel.app`). The brief asks for work on `main`, so Stage A creates `main` from the same history and pushes there. **Two follow-ups for the owner:**

1. Set `main` as the GitHub default branch.
2. Point Vercel's production branch at `main`.

Stage A also pushed its commits to `claude/blissful-gauss-8ua28l`, so both branches match. The live site is unchanged except for the Next.js patch; Stage A adds documents and scripts only. Until the owner switches it, Vercel production follows `claude/blissful-gauss-8ua28l`.
