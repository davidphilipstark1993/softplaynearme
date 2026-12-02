# Muse: redirects, hub centres and static data for the 2 Dec Neon data fixes

Repo: davidphilipstark1993/softplaynearme (Next.js 16 on Vercel; Neon Postgres). Work on a new branch from `main` and open a PR. Never commit secrets.

## Background
David is about to run a SQL file against Neon that moves venues to the town in their own postcode and retires 5 duplicate or hire listings. A venue's URL is `/soft-play/{city_slug}/{slug}`, so **every move changes the venue's URL**. Your PR has to ship first, so no moved URL ever 404s. `lib/redirects.ts` `pendingSources` lets the new URL render from the old DB row until the DB catches up, so deploying before the DB change is safe.

Every move was checked against the venue's address and its full postcode (local authority and ward via postcodes.io).

**Sections David is running: A, B, C, D.** (David: delete any you are NOT running before sending. Muse: include redirects and data changes only for the sections listed.)

## 1. Add these 301s to `data/redirects.json`
Format: `{ "source": "...", "destination": "...", "permanent": true }`.

```
# A: requested moves
/soft-play/brighton/magic-castle-soft-play-peacehaven -> /soft-play/peacehaven/magic-castle-soft-play-peacehaven
/soft-play/brighton/monkey-bizness-lewes -> /soft-play/lewes/monkey-bizness-lewes
/soft-play/hastings/kids-play-esk-eastbourne -> /soft-play/eastbourne/kids-play-esk-eastbourne
/soft-play/sunderland/kosmic-kingdom-hartlepool -> /soft-play/hartlepool/kosmic-kingdom-hartlepool
/soft-play/sunderland/jumbo-jim-soft-play -> /soft-play/south-shields/jumbo-jim-soft-play
# B: same towns (Peacehaven, Eastbourne)
/soft-play/brighton/meridian-mayhem -> /soft-play/peacehaven/meridian-mayhem
/soft-play/hastings/fort-fun -> /soft-play/eastbourne/fort-fun
/soft-play/hastings/jumpn-fun-inflatable-park-eastbourne -> /soft-play/eastbourne/jumpn-fun-inflatable-park-eastbourne
/soft-play/hastings/leos-play-den -> /soft-play/eastbourne/leos-play-den
# C: Bolton/Preston cluster
/soft-play/bolton/abuk-soft-play-pemberton-bolton-preston -> /soft-play/wigan/abuk-soft-play-pemberton-bolton-preston
/soft-play/bolton/little-buddies-play-centre-and-cafe-bolton-preston -> /soft-play/wigan/little-buddies-play-centre-and-cafe-bolton-preston
/soft-play/bolton/red-robin-wacky-warehouse-bolton-preston -> /soft-play/wigan/red-robin-wacky-warehouse-bolton-preston
/soft-play/bolton/run-and-jump-wigan-bolton-preston -> /soft-play/wigan/run-and-jump-wigan-bolton-preston
/soft-play/manchester/charlie-park-bolton-preston -> /soft-play/wigan/charlie-park-bolton-preston
/soft-play/bolton/poachers-wacky-warehouse-bolton-preston -> /soft-play/preston/poachers-wacky-warehouse-bolton-preston
/soft-play/bolton/rascals-party-play-centre-bolton-preston -> /soft-play/preston/rascals-party-play-centre-bolton-preston
/soft-play/bolton/jungle-world-leyland-play-park-bolton-preston -> /soft-play/preston/jungle-world-leyland-play-park-bolton-preston
/soft-play/bolton/the-secret-garden-play-cafe-bolton-preston -> /soft-play/chorley/the-secret-garden-play-cafe-bolton-preston
/soft-play/bolton/tiny-rockers-bolton-preston -> /soft-play/chorley/tiny-rockers-bolton-preston
/soft-play/bolton/wiggleworks-playspace-bolton-preston -> /soft-play/chorley/wiggleworks-playspace-bolton-preston
/soft-play/bolton/funtazia-softplay-bolton-preston -> /soft-play/blackburn/funtazia-softplay-bolton-preston
/soft-play/bolton/temple-of-fun-bolton-preston -> /soft-play/blackburn/temple-of-fun-bolton-preston
/soft-play/bolton/playtime-play-centre-bolton-preston -> /soft-play/accrington/playtime-play-centre-bolton-preston
# D: retired duplicates / hire firm
/soft-play/sunderland/jumbo-jim -> /soft-play/south-shields/jumbo-jim-soft-play        (if A is not run: /soft-play/sunderland/jumbo-jim-soft-play)
/soft-play/nottingham/little-moos-play-barn -> /soft-play/matlock/little-moo-s-play-barn-ltd
/soft-play/nottingham/cyril-s-nut-hut-nottingham -> /soft-play/nottingham/cyrils-fun-house-nottingham
/soft-play/hastings/leo-leisure -> /soft-play/eastbourne/leos-play-den                 (if B is not run: /soft-play/hastings/leos-play-den)
/soft-play/york/york-soft-play-hire-york -> /soft-play/york
# Sky High (permanently closed; Meridian Mayhem runs the same site). These two ALREADY exist, pointing at /soft-play/brighton: change their destination.
/soft-play/brighton/sky-high-trampoline-park -> /soft-play/peacehaven/meridian-mayhem   (if B is not run: /soft-play/brighton/meridian-mayhem)
/soft-play/hastings/sky-high-trampoline-park -> /soft-play/peacehaven/meridian-mayhem   (same)
```

**No chains.** These 21 existing redirects point at URLs that are now moving. Change each destination to the URL's new final location:
```
/soft-play/bolton/charlie-park-bolton-preston, /soft-play/bolton-preston/charlie-park-bolton-preston  (both -> wigan/charlie-park-bolton-preston)
/soft-play/hastings/monkey-bizness-lewes                                     -> lewes/monkey-bizness-lewes
/soft-play/sunderland/jumbo-jim-soft-play-sunderland, /soft-play/sunderland/jumbo-jim-soft-play-newcastle,
/soft-play/newcastle/jumbo-jim-soft-play-newcastle, /soft-play/sunderland/jumbo-jim-2     (all -> south-shields/jumbo-jim-soft-play)
/soft-play/york/york-soft-play-hire                                          -> /soft-play/york
/soft-play/bolton-preston/{the 13 Bolton-cluster slugs above}                 -> their new wigan/preston/chorley/blackburn/accrington URL
```
To be safe, compute it programmatically: for every entry whose destination is a source above, set its destination to that source's new destination. Then confirm no destination is itself a source.

## 2. Match `data/generated/` (static export) to the DB change
`npm run build` builds from `data/generated/*.json`, and the tests check every redirect destination is a live page in that export. Apply the same change to `venues.json` and `venuesByTown.json`, and recompute `towns.json`:
- Set `townSlug`/`town` for the moved ids. A: 1952 → peacehaven, 791 → lewes, 799 → eastbourne, 2006 → hartlepool, 442 → south-shields. B: 1950 → peacehaven; 796, 801, 798 → eastbourne. C: 458, 368, 389, 402, 348 → wigan; 448, 437, 341 → preston; 457, 358, 372 → chorley; 362, 344 → blackburn; 410 → accrington.
- Remove the D ids: 1888, 1931, 545, 807, 184.
- Town display names: Peacehaven, Lewes, Eastbourne, Hartlepool, South Shields, Wigan, Preston, Chorley, Blackburn, Accrington.

After David runs the SQL, `npm run data:rebuild` (which reads Neon) will produce the same result.

## 3. Hub centres for the new towns (`data/hub-centres.json`)
Add `peacehaven, lewes, eastbourne, hartlepool, south-shields, wigan, preston, chorley, blackburn, accrington`, in the same format and from the same source as the existing entries: OS Open Names town centre, `"source": "os-names:Town"`. Don't estimate the coordinates.

Why: `lib/indexing.ts` merges a hub with fewer than 3 venues into an indexable hub within 25 km, but only when the hub has a centre. Expected result with centres:
- Eastbourne (4), Wigan (4 soft play + 1 trampoline park), Preston (3) and Chorley (3) become indexed hubs.
- Peacehaven (2) and Lewes (1) merge into Brighton and show in its "Soft play near Brighton" section, where they appear today.
- South Shields (1) and Hartlepool (1), Blackburn (2) and Accrington (1) merge into the nearest indexable hub if it's within 25 km. Otherwise they stay as noindex pages.

Without centres, all of those small hubs are standalone noindex pages, and Peacehaven and Lewes drop off Brighton's page.

## 4. Other code fixes noticed
- **`npm run data:build` is dangerous.** `scripts/buildSoftplayData.mjs` rebuilds `data/generated` from the old CSV `data/softplay_master_populated.csv` and would bring back hundreds of retired venues. Remove it, or rename it (e.g. `data:build:legacy-csv`) with a warning. `data:rebuild` is the correct command.
- **Sunderland catchment (optional).** 7 of Sunderland's remaining 11 venues are in Washington (NE37), Seaham (SR7) or Houghton-le-Spring (DH4). Add a Sunderland entry to `data/postcode-localities.json` `hubs`, like Hull's (`core: ['Sunderland']`, `nearby: [...]`), so they show in a "near Sunderland" section. No URL changes.

## 5. Tests and checks
- Update any test that pins these venues' hub or count (e.g. `scripts/city-reassignment.test.mjs`, `scripts/slugs.test.mjs`) to the new locations, with a short comment saying why.
- `npm test`, `npx tsc --noEmit`, `npm run build`. On a local `next start`, check:
  - each old URL above answers one 301 to its new URL;
  - each new URL returns 200 with a self canonical;
  - `/soft-play/eastbourne` lists 4 venues;
  - `/soft-play/brighton` still shows 6 in its main list.

## 6. Not now: future slug renames (audit only; nothing to do yet)
When David approves, these get a 301 first, then a DB slug update. The old URL is the city plus the slug as it is today. The full list is in `scripts/slug-mapping-2026-12-02.csv` on David's side:
bradford/5-alive-bradford-adventure-… → 5-alive; birmingham/airhop-…-formerly-rush-birmingham → airhop-adventure-trampoline-park; bournemouth/bcp-leisure-kings-park-… → bcp-kings-park-leisure-centre; bradford/the-hidden-village-keighley-… → the-hidden-village-keighley; edinburgh/tumbles-at-portobello-… → tumbles-at-portobello; edinburgh/wonder-world-…-leith-edinburgh → wonder-world-leith; glasgow/wonder-world-…-east-kilbride-glasgow → wonder-world-east-kilbride; leeds/grass-hoppers-…-tingley-garden-centre-leeds → grass-hoppers-tingley; leicester/360-play-leicester-family-… → 360-play; leicester/tots-play-baby-development-… → tots-play-blaby; nottingham/freestyle-trampoline-park-… → freestyle-trampoline-park; southend/360-play-basildon-family-… → 360-play-basildon. The 14 Bolton-cluster slugs also end in `-bolton-preston`. If David wants, they can drop that suffix in the same step as the move, so there's one redirect instead of two.

## Don't
Don't touch the database, and don't change venue data beyond section 2. Tell David when the PR is merged and deployed: he runs the SQL only after that.
