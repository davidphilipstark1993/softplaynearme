# SEO programme: implementation checklist

Persistent tracker for the "Soft Play Near Me master SEO" brief (started 30 Nov 2026).
Each wave works on its own `seo/…` branch from `origin/main`. Update this file as items land.

## Ground rules (from the brief, applied here)

- Never invent venues, prices, facilities, events or reviews. Unknown stays unknown.
- A facility flag is only used when it is `true`. In this DB, `false` usually means "not confirmed".
  `accepts_walk_ins` (true on every row) and `toilets` (true on every row) are defaults, not data,
  so they are never used to select venues.
- Indexable specialist and category pages need at least 3 matching, indexable venues.
- No paid APIs. The DB is Neon Postgres, not Supabase. Deploys run from Vercel on merge to `main`.

## Audit findings (30 Nov 2026)

Active venues: 1,800. Listed soft play (venue_type `indoor`/`pub`): 1,117. Visible-type hubs with ≥3 venues: 78.

Fill rate across the 1,413 non-playground, non-hire venues:

| Field | Confirmed true / filled |
|---|---|
| Café | 356 |
| Parties | 315 |
| Toddler area | 133 |
| Outdoor play | 93–103 |
| Baby area / under-1s | 74 / 20 |
| SEN friendly / SEN sessions | 75 / 42 |
| Wheelchair access | 70 |
| Role play (flag) | 50 |
| Parking / free parking | 93 / 22 |
| Membership | 7 |
| Child price (`price_from`) | 57, of which ~45 come from a dated official-website check |
| Age range | 71 |
| Opening hours (structured) | 792 |

Cities with ≥3 matching soft play venues per facility: café 33, parties 28, outdoor 12,
toddler 7, SEN 6, wheelchair 5, parking 4, baby 3. The brief's "cheap", "under £5",
"adults go free", "open Sundays" and "memberships" location pages are **not supportable**:
the data does not exist yet for more than a handful of venues. They stay in the keyword
matrix as research items until enrichment fills the fields.

Search Console (3 months to 24 Nov 2026), demand with no dedicated page: "role play cafe / centres near me",
"trampoline park near me" (216), "cheap soft play near me" (104), "cheapest soft play near me" (33),
"soft play for under 1s" (36+35), "sensory soft play near me" (42).

### Overlap with open PR #46 (claude/loving-heisenberg-3gi1fp)

PR #46 already covers: indexing thresholds (`lib/indexing.ts`, ≥3 venues for category pages, thin-hub merges),
410s for retired listings, venue-page rewrite, enrichment review queue (`scripts/enrichment/`), and drafts
for /methodology, /corrections and /about that need owner decisions (name, address, re-check frequency).
This programme does not touch those areas, to avoid conflicts. When #46 merges, the filter-page
≥3 rule and the enrichment queue come with it.

## Wave 1 (branch `seo/domination-phase1`)

- [x] Audit: repo, DB fill rates, GSC demand, PR #46 overlap
- [x] This checklist
- [x] National hub: role-play centres (`/role-play-centres`)
- [x] National hub: trampoline parks (`/trampoline-parks`)
- [x] National price comparison page (`/soft-play-prices`) from dated official prices only
- [x] Tool: family admission cost calculator (`/tools/soft-play-cost-calculator`)
- [x] Tool: birthday party cost calculator (`/tools/party-cost-calculator`)
- [x] Tools index (`/tools`)
- [x] Editorial policy page (`/editorial-policy`) describing the process that exists on `main`
- [x] Seasonal calendar (`lib/seasonal.ts`) feeding the admin dashboard
- [x] Admin SEO dashboard (`/admin/seo`): counts, fill rates, eligibility per city × facility, seasonal queue
- [x] ~~Blog: "How much does soft play cost"~~ dropped: `/soft-play-prices` answers that query, and a post would cannibalise it
- [x] Sitemap and internal links for every new page
- [x] Tests, lint, tsc, production build
- [ ] PR, merge, production verification

Data fix applied: `scripts/migrations/phase19-01-price-to-from-notes.mjs` filled `price_to` on 7 venues from their own price notes (undo SQL printed by the script).

Results (live DB, 30 Nov 2026): /soft-play-prices lists 44 centres, /role-play-centres 52 venues in 33 towns,
/trampoline-parks 36 parks in 28 towns. The sitemap lists 1,894 indexable URLs.

## PR #46 merge (30 Nov 2026)

- [x] Merged main into #46 (13 conflicts) and ported county pages, category hubs, prices, search and /admin/seo to `lib/indexing.ts`
- [x] `phase18-02` (additive schema) applied **before** the deploy, so the new columns existed when the code went live
- [x] `gone.json` / `redirects.json` regenerated with the 24 Nov GSC export: 84 retired URLs with clicks 301 to their hub
- [x] Merged as #46, deployed, then `phase18-01 --execute`: 409 retired, 37 reclassified, 4 merged, 213 placeholder images nulled. Backup in `scripts/output/backups/` (gitignored, local only)
- [x] Static export rebuilt from the cleaned DB
- [ ] 114 "review"-tier off-category venues: still need a decision (from #46)

## Wave 2 (branch `seo/wave2-cafe-pages`)

- [x] `/soft-play/{city}/with-cafe` filter pages on the #46 rules (indexable with an indexable hub and ≥3 matching venues). Intro, details and FAQs come from the venues on the page (`lib/filterIntro.ts`)
- [x] City hubs link to the café page only when it is indexable. Sitemap, admin matrix and venue counts include it
- [x] `phase19-02`: retired "Admiral Casino: York" (an adult slots venue listed as soft play). The URL returns 410, and its old slugs 301 to the York hub

## Backlog (not yet supportable or not started)

- Location pages for cheap / free / adults-free / open-Sunday / membership: blocked on data.
- Per-city outdoor-play and wheelchair pages: not yet. The outdoor flag looks noisy (Cardiff 17, Norwich 13 from keyword extraction). Verify it through the enrichment queue first.
- Venue enrichment at scale: `scripts/enrichment/scrape-venue-facts.mjs` (merged with #46) writes to a review queue. Approving facts needs a human pass in `review-queue.mjs`.
- Blog clusters from the brief (babies, money, parties, SEN, practical, alternatives): each article
  needs per-venue source checks like `lib/blogPostsSocks.ts`. Budget about one researched article per session.
- Seasonal guides: February half-term needs per-council dates. Do not publish without them.
- Search Console API: no authorised access in the repo. CSV exports in `seo-data/gsc-*` are the source.
