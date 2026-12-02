# Neon data fixes: findings, SQL and what Muse needs (2 Dec 2026)

**No database access from this session.** There is no `DATABASE_URL` or `.env.local` in this container, so I took no
backup and ran nothing against Neon. All analysis comes from the static export rebuilt from Neon on 30 Nov
(`data/generated/venues.json`, 1,386 active venues, `main` at `0c31e81`). Every row was checked by address and
postcode against postcodes.io, and closures and duplicates against the web. The SQL was tested on a local
PostgreSQL 16 copy of that export: every guarded statement hit its row, a second run changed nothing, and it ran
with no errors (A moved 5, B 4, C 14). Nothing was pushed.

Files:
- `scripts/fix-softplay-data-2026-12-02.sql`: backup, read-only checks, moves (A/B/C), retires (D, commented
  out), hard deletes (E, commented out) and slug renames (F, commented out, not for running yet)
- `scripts/slug-mapping-2026-12-02.csv`: every URL that changes, for Muse's 301s

## Run order (important)

A venue's URL is `/soft-play/{city_slug}/{slug}`, so **a city move changes its URL**. Run in this order:

1. SQL **section 0** (backup into `venues_backup_20261202`, row counts) and **section 1** (read-only checks; compare
   1a with the tables below).
2. Muse deploys the 301s for `change_type = move / retire / repoint` from the CSV, and adds hub centres for the
   new towns (see the last section).
3. SQL **A → B → C** (each is one transaction; each prints the number of rows moved), then **D** if approved.
4. `npm run data:rebuild` (from Neon). **Not `npm run data:build`**: that rebuilds from an old CSV
   (`data/softplay_master_populated.csv`) and would overwrite the export with stale data, bringing back
   hundreds of retired venues.
5. `npm run validate` (it needs the DB, so I couldn't run it here).

If the moves run before the 301s are live, the moved URLs 404 until they are. Kids Play ESK alone had 3,397
impressions.

## 1. Backup

Not taken: no DB access. Section 0 creates `venues_backup_20261202 AS SELECT * FROM venues` and prints the
row counts (export: 1,386 active). It also creates `venue_changes_20261202`, which logs every change
(old → new, with evidence).

## 2. City changes (SQL sections A–C), with evidence

Each UPDATE is guarded by id + name + slug + current city_slug + postcode + Google place id, so a row that has
changed since the export is simply not touched.

**A. Requested in the brief**

| id | Venue | From → to | Postcode evidence (postcodes.io) |
|---|---|---|---|
| 1952 | Magic Castle Soft Play (Peacehaven Leisure Centre) | brighton → peacehaven | BN10 8BB: Lewes district, Peacehaven parish |
| 791 | Monkey Bizness Lewes | brighton → lewes | BN8 6JL: Lewes parish, Cliffe Industrial Estate |
| 799 | Kids Play ESK Eastbourne | hastings → eastbourne | BN22 8TR: Eastbourne, St Anthony's ward |
| 2006 | Kosmic Kingdom Hartlepool | sunderland → hartlepool | TS24 0RN: Hartlepool, High Point Retail Park |
| 442 | Jumbo Jim Soft Play | sunderland → south-shields | NE33 5AG: South Tyneside, 2 Garwood St |

**Brief items already done on 25 Nov (`phase8-01`):** these rows are already `is_active = false`, off the site and 301'd.
- `the-hub-peacehaven` (812): community hub, not soft play.
- `peacehaven-leisure-centre-hastings` (1605): the building listing. Its soft play is Magic Castle (1952), which is being moved. Its slug isn't renamed, since the row is retired.

**B. Same towns, not named in the brief (recommended)**

| id | Venue | From → to | Evidence |
|---|---|---|---|
| 1950 | Meridian Mayhem | brighton → peacehaven | BN10 8JQ, Peacehaven. Without it Peacehaven is split across two hubs. |
| 796 | Fort Fun | hastings → eastbourne | BN22 7LQ, Eastbourne |
| 801 | Jump'n Fun Inflatable Park | hastings → eastbourne | BN21 3NW, Eastbourne |
| 798 | Leo's Play Den | hastings → eastbourne | BN21 3HJ, Eastbourne |

With B, Eastbourne has 4 venues and its hub is indexable. Without B, it's a one-venue page that is noindexed.

**C. Bolton/Preston cluster: 14 moves.** 13 of Bolton's 25 listed venues (12 counted as soft play; Run and Jump is a trampoline park) were filed there by the import's search city, plus Charlie Park from Manchester.

| id | Venue | From → to | Evidence |
|---|---|---|---|
| 458, 368, 389, 402 | ABUK Pemberton, Little Buddies, Red Robin Wacky Warehouse, Run and Jump | bolton → wigan | WN5 8BP, WN3 4DP, WN5 0UJ, WN3 4FN: Wigan borough |
| 348 | Charlie Park | manchester → wigan | M46 9FD: Wigan borough, Atherton |
| 448, 437 | Poachers Wacky Warehouse, Rascals | bolton → preston | PR5 6BA, PR5 4AR: South Ribble, post town Preston |
| 341 | Jungle World Leyland | bolton → preston | PR25 2DY: Leyland, South Ribble, 9 km from Preston (judgement: grouped with Preston) |
| 457, 358, 372 | Secret Garden, Tiny Rockers, Wiggleworks | bolton → chorley | PR7: Chorley borough (Chorley, Buckshaw, Coppull) |
| 362, 344 | Funtazia, Temple of Fun | bolton → blackburn | BB1 Blackburn, BB3 Darwen: Blackburn with Darwen |
| 410 | Playtime Play Centre | bolton → accrington | BB5 3JP: Hyndburn |

These stay under Bolton because they are in Bolton borough: Amazonia and Fun Valley (BL1), Bee Hive (Horwich, BL6) and Party and Play (Westhoughton, BL5).

**Birmingham cluster: checked, no changes.** All 25 venues with `-birmingham` slugs filed under Solihull, Tipton,
Halesowen, Dudley, Walsall, Stourbridge, Smethwick, Wombourne, Willenhall, Telford or Tamworth are under the hub
for the town in their own postcode.

**Bradford/Leeds:** no `-leeds` slugs are left under Bradford; they were fixed earlier.

**Millie's Magical Garden:** the row exists and is active: id 268, sunderland, The Oval, NE37 2QD (Washington). It's
on Sunderland's main list in the export. If the live page doesn't show it, the live DB differs from the
30 Nov export. Section 1a will show it.

## 3. Removal list (for your approval)

**Section D: retire** (`is_active = false`, URL 301s; commented out until you approve). This is the same soft
retire every earlier clean-up used: reviews and history stay, and the page stops.

| id | Row | Why | 301 to |
|---|---|---|---|
| 1888 | sunderland/jumbo-jim | Duplicate of 442: same address (2 Garwood St, South Shields NE33 5AG); no postcode field, no place id | south-shields/jumbo-jim-soft-play |
| 1931 | nottingham/little-moos-play-barn | Duplicate of 535: same address (100 Nottingham Rd, Somercotes DE55 4LY); no place id | matlock/little-moo-s-play-barn-ltd |
| 545 | nottingham/cyril-s-nut-hut-nottingham | Duplicate of 541: the same venue under its older name (3 Acton Rd, Long Eaton NG10 1FR) | nottingham/cyrils-fun-house-nottingham |
| 807 | hastings/leo-leisure | Bingo, arcade and diner complex at 3 Pevensey Rd. Its soft play is 798 Leo's Play Den | (eastbourne or hastings)/leos-play-den |
| 184 | york/york-soft-play-hire-york | Mobile soft play hire delivered to homes, no fixed centre | /soft-play/york |

**Section E: hard DELETE.** Optional and irreversible except from the backup. My recommendation: don't run it. These
rows are already inactive (25 Nov), so deleting them changes nothing visible, and the cascade also deletes their
reviews, pricing, sessions and photos.

| id | Row | Status |
|---|---|---|
| 803 | sky-high-trampoline-park | **Confirmed permanently closed.** Wave Active reopened the site as Meridian Mayhem (row 1950, already separate) |
| 812 | the-hub-peacehaven | inactive |
| 1605 | peacehaven-leisure-centre-hastings | inactive |
| 1610 | seaside-rec-playground-hastings | inactive (outdoor playground) |
| 1454 | leisure-centre-playground-brighton | inactive (outdoor playground) |
| 1460 | speedyinflatables-bouncy-castle-sussex-soft-play-hire-brighton | inactive (hire) |
| 1450 | bounce-about-sussex-bouncy-castle-soft-play-hire-brighton | inactive (hire) |

**Other playgrounds and hire firms:** none are left in the active export as a type. The 30 Nov rebuild already
excludes park-playground, mobile-hire and retail. York Soft Play Hire is the one hire firm I found and could
verify. Z-A-K is listed under unverified.

**Other permanently closed venues:** the export doesn't carry Google's business status, so I can't list them from
here. Section 1b lists any active row whose DB `status` says closed.

## 4. Duplicates: keep vs retire

| Pair | Verdict | Evidence |
|---|---|---|
| 5 Alive Bradford | **One row already** (188). The other slugs are 301s. | Only id 188 is active; its 91-character slug is in the rename list |
| Monster Mayhem: Star City (1095) vs Dudley Port (1074) | **Keep both**: two branches | Unit 19 Star City, B7 5SA vs 175 Dudley Port, DY4 7RG; both listed separately in directories |
| Fun Valley: Nottingham (531), Leicester (581), Derby (546), Bolton (352) | **Keep all**: separate addresses and place ids | Leicester is confirmed at 62 Evington Valley Rd. **Nottingham (NG4 2BA) is unverified**: I found nothing online |
| Jumbo Jim 1888 / 442 | Keep 442, retire 1888 | Same address; 442 has the postcode and place id |
| Little Moo's 1931 / 535 | Keep 535, retire 1931 | Same address; 535 has the place id |
| Cyril's Nut Hut 545 / Fun House 541 | Keep 541, retire 545 | One venue, two names; the food hygiene rating lists Cyril's Fun House |
| Leo Leisure 807 / Leo's Play Den 798 | Keep 798, retire 807 | The soft play is inside the bingo and arcade complex |
| Same place id, whole table | **None** | Section 1c re-checks this live |
| Shared address, different place ids | Separate businesses, keep | Retail and leisure parks: Codona's / Smuggler's Cove, 360 Play / Rock Up, Go Bananas / AirHop, Gravity / Rock Up Hull, and others |

## 5. Slug mapping

`scripts/slug-mapping-2026-12-02.csv` has columns `old_city_slug, old_slug, new_city_slug, new_slug, change_type,
sql_section, notes`. It contains:
- 23 `move` rows (slug unchanged, city changes)
- 5 `retire` rows
- 12 `rename` rows: every slug over 60 characters, each proposed at 40 characters or fewer, checked unique in its hub and not
  an existing redirect source. Audit only: section F stays commented out.
- 2 `repoint` rows: Sky High's old URLs (23 clicks, position 9.4) 301 to the Brighton hub today and should go
  to Meridian Mayhem on the same site.

The 14 Bolton-cluster slugs also end in the junk `-bolton-preston` suffix. Renaming them in the same step as the
move means one redirect instead of two later. The suggested slug is in each row's notes.

## 6. Counts before / after (projected)

Projected by running the site's own hub-listing and indexing code on the export, with sections A–D applied:

| Hub | Main list before | after | Hub page after |
|---|---|---|---|
| Total active records | 1,386 | 1,381 | |
| Soft play (counted) | 1,058 | 1,053 | |
| Brighton | 6 | 6 | indexed (Peacehaven and Lewes were already only in its "near Brighton" section) |
| Worthing | 3 | 3 | indexed |
| Hastings | 14 | 9 | indexed |
| Eastbourne | – | 4 | indexed |
| Peacehaven | – | 2 | noindex |
| Lewes | – | 1 | noindex |
| Sunderland | 14 | 11 | indexed |
| Hartlepool | – | 1 | noindex |
| South Shields | – | 1 | noindex |
| Bolton | 25 | 13 | indexed |
| Wigan / Preston / Chorley | – | 4 / 3 / 3 | indexed |
| Blackburn / Accrington | – | 2 / 1 | noindex |

The brief's targets were already met in the 30 Nov export: Brighton in-city 6, Worthing 3, and Peacehaven, Hastings
and Lewes venues not on Brighton's main list.

**Validation and rebuild:** not run, because both need the DB. `npm run data:build` must not be used (see Run order).

## 7. Unverified (left as they are)

- **Fun Valley Nottingham** (531, NG4 2BA): has a Google place id, but I found no other listing for it.
- **Happy Adventures Play Village (515) / The Magical Forest (521)**, 25 St James's Rd, Huddersfield HD1 4QA:
  same building. The Magical Forest material online dates from about 2016–17, so it may have closed or been replaced.
- **Amaisleys (1194) / Happy Dayz (1199)**, 166–168 Townsend Ln, Liverpool L13 9DN: same address, no place ids, no
  web listing found. Possibly one venue renamed.
- **Z-A-K soft play and castle hire** (1879, Llanelli, Google category "Entertainer"): looks like a hire firm, but I
  couldn't confirm it has no fixed venue.
- **Leisure centres typed as soft play:** York Leisure Centre (167) and Burnholme Sports Centre (182). These are in
  the off-category "review" tier from the AdSense audit. I haven't changed them.
- **Permanently closed venues beyond Sky High:** can't be listed without the DB (section 1b).

## 8. What Muse needs next (code and data files I didn't touch)

1. **301s** for every `move`, `retire` and `repoint` row in the CSV, deployed before sections A–D run. The site's
   `pendingSources` bridge renders a moved venue at its new URL from the old row, so deploying the redirects
   first is safe.
2. **`data/hub-centres.json` entries** for peacehaven, lewes, eastbourne, hartlepool, south-shields, wigan,
   preston, chorley, blackburn and accrington. Without centres, the thin new hubs can't merge into a neighbour and stay
   as noindexed one- or two-venue pages. With them, Peacehaven and Lewes would merge back into Brighton's "near
   Brighton" section, South Shields into Sunderland or Newcastle, and Blackburn and Accrington into a nearby hub.
3. **Sunderland:** of the 11 venues left, 7 are in Washington (NE37), Seaham (SR7) or Houghton (DH4). A
   `data/postcode-localities.json` catchment for Sunderland, like Hull's, would move them into a "near Sunderland" section
   with no URL changes.
4. **Remove or rename `npm run data:build`.** It overwrites the DB-built export with an old CSV.
5. **Slug renames** (section F), when ready: a 301 per row first, then the UPDATEs.
