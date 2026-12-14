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

## D-009 The Feeling Lock overrides "futuristic" (2026-12-14)

PLAN.md described the goal as a "futuristic" site. The owner's brief locks the genre: calm light ground, photo-led, quiet, warm and editorial, and rejects techy directions. All three Phase 2 directions stay inside the measured feeling profile (AUDIT.md section 11). PLAN.md's goal line is corrected.

## D-010 Baseline tag and default branch done (2026-12-14)

On the owner's machine: `source-baseline` is now an annotated tag at `52d7778`, the temporary branch of the same name is deleted on the remote, and `main` is the GitHub default branch. `claude/blissful-gauss-8ua28l` is untouched; Vercel production still follows it until the owner moves it.

## D-011 Running the baseline locally (2026-12-14)

The baseline pins Next 16.4.2, which now refuses to run because of the security advisory (D-003). The worktree at `../arlow-source-baseline` gets next 16.4.6 installed with `npm i --no-save`, so only its `node_modules` change; its code and the tag are untouched. It runs with `npx next dev -p 3001`.

## D-012 One material set for the collection, restyled per direction (2026-12-14)

The nine pieces of "Common Ground" share one material set (white oak, ash, walnut, honed limestone, patinated bronze, oatmeal linen, moss wool). Each direction changes the rooms, light, props and grade around them, never the pieces. This keeps products consistent whichever direction is picked.

## D-013 Phase 2 images: JPEG copies in git, PNG masters local (2026-12-14)

The 12 direction images are committed as 1800 px JPEGs in `docs/revamp/directions/web/`. The 2 to 3 MB PNG masters stay in `docs/revamp/directions/img/` on the owner's machine and are git-ignored, so history does not carry 30 MB of samples that Phase 5 replaces anyway.

## D-014 Working name in mocks (2026-12-14)

Direction boards use Teasel, the top-scoring name, as the working name in page mocks, and show all three shortlisted names as wordmarks in every direction. The name pick and the direction pick stay independent.

## D-015 Name: Teasel (2026-12-14)

The owner delegated the name choice. Teasel wins: top score (28 of 30), a real word with a craft story (the plant whose dried heads raised the nap on wool), six letters, an easy wordmark in every direction, and no furniture brand found using it. Kestin and Oskel are set aside. A formal trademark and domain check stays with the owner before the sold version ships.

## D-016 Direction: Umber (2026-12-14)

The owner picked Direction B, Umber. Locked spec, realism standard and studio-level execution standard are in DIRECTION.md. Bleached and Sunstone are closed and their tabs shut.

## D-017 Accent: fired clay #B08A72 (2026-12-14)

Rust `#9A4A2B` fails the feeling profile (chroma 46, far too loud). The softer clay `#AE9B8C` passes the chroma band but sits only ΔE 4.8 from the source taupe `#A89F94`, which would make the new site traceable to the source. Fired clay `#B08A72` sits ΔE 16 from the source taupe, keeps L* 60 inside the band, and carries walnut black labels at 5.15:1. Its chroma (21) is over the 12 band, so that row scores near, not pass. Traceability outweighs one near row.

## D-018 Open questions from PLAN.md section 7 (2026-12-14)

1. Category scope: the 9 Common Ground pieces in COLLECTION.md (dining, living, entryway).
2. Cart: no cart. Made to order with an enquiry, as in the source. A demo checkout would add scope with no gain for the genre.
3. Enquiry: an on-page enquiry form on the product page posting through the same server route pattern as the newsletter, with a prefilled mailto fallback when no webhook is set. It shows the form states the quality bar needs.
4. Theme: single light theme. Dark appears only as the walnut header bar, the footer and photographs.
5. Domain: teasel-studio.com in demo copy and email only. Nothing is bought.
6. Listing target: a general template marketplace format until the owner names one; screenshots at 1440 by 900, 390 by 844 and a 1600 by 1200 cover.
7. History: waits for the owner. No action until approved.

## D-019 Repository and Vercel renamed to Teasel (2026-12-14)

At the owner's request: the GitHub repository `zootric/Furniture` is now `zootric/teasel` (GitHub redirects the old URL), the Vercel project `furniture` is now `teasel` (same project ID), and `teasel.vercel.app` is attached to production and serves. The package name is `teasel`. Production still deploys from `claude/blissful-gauss-8ua28l`, so teasel.vercel.app shows the old source site until the owner approves the revamp and production moves to `main` (D-008).

## D-020 Copy calls (2026-12-14)

- Tagline: "Made slowly, kept for good." It beats the working line, which echoed the source About page ("meant to stay").
- Navigation: "Notes" for the journal and "Studio" for about, so no source page name survives. Routes keep their paths until Phase 6 decides on redirects.
- Service claims: the site ships the versions without the invented claims (no included Fallow delivery and setup, no ten minute Hollin assembly) until the owner confirms the services are real. Same for the three day reply time and opening hours, which stay as demo placeholders a buyer edits.
- Articles run 500 to 800 words; the Phase 6 article layout is sized for that body length.

## D-021: no formal trademark or domain check (2026-12-14)

The owner dropped the formal trademark and domain check for Teasel. D-015 rests on the earlier informal search, which found no furniture brand using the name.
