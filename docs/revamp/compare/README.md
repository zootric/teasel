# Side-by-side compare

Filled in Stage B (Phases 2 and 7). For every section, put the source capture and the new capture at the same width next to each other. No Downgrade rule 7: if the new version looks simpler, flatter, emptier or less detailed, it fails and is redone.

## How to capture

```bash
# 1. Run the untouched source next to the new build
git worktree add ../furniture-source-baseline source-baseline
(cd ../furniture-source-baseline && npm ci && npx next build && npx next start -p 3001) &

# 2. Run the new build
npm run build && npx next start -p 3000 &

# 3. Capture both at 390 and 1440, with interaction states
node scripts/revamp/capture.mjs --base http://localhost:3001 --out docs/revamp/compare/source --widths 390,1440 --states
node scripts/revamp/capture.mjs --base http://localhost:3000 --out docs/revamp/compare/new --widths 390,1440 --states
```

The new site's routes may change. Pass `--routes` with the new paths for the second run, and list the source-to-new route mapping in the table below.

## Verdicts

| Section | Width | Source | New | Verdict (richer / equal / fails) | Notes |
| --- | --- | --- | --- | --- | --- |
