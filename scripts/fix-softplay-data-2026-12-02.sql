-- Soft Play Near Me: data fixes, 2 Dec 2026 (Neon). Prepared from the static export rebuilt from Neon on
-- 30 Nov 2026 (data/generated/venues.json); the session that wrote this had no DB access, so EVERY statement
-- is guarded by id + name + slug + city_slug (+ postcode, + google_place_id where held): a row that has
-- changed since the export matches nothing and is simply not updated. Check each "UPDATE n" count.
--
-- Run in psql, one section at a time:   psql "$DATABASE_URL" -f scripts/fix-softplay-data-2026-12-02.sql
-- (or paste sections). Report: reports/data-fixes-2026-12-02.md.
--
-- ORDER MATTERS. A venue's URL is /soft-play/{city_slug}/{slug}: changing city_slug changes the URL.
--   1. Section 0 (backup) and section 1 (read-only checks): run now.
--   2. Muse deploys the 301s in scripts/slug-mapping-2026-12-02.csv (change_type = move / retire)
--      AND hub centres for the new town slugs (see the report). Only then:
--   3. Sections A/B/C (city moves) and D (retires).  Then: npm run data:rebuild  (NOT data:build).
--   4. Section E (hard deletes) only if David approves; section F (slug renames) is NOT for running yet.
-- If the moves run before the redirects are live, the moved URLs 404 until they are (Kids Play ESK alone
-- had 3,397 impressions in the last 3 months).

-- ═══ 0. BACKUP (run first) ═════════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS venues_backup_20261202 AS SELECT * FROM venues;
SELECT (SELECT COUNT(*) FROM venues) AS venues_rows,
       (SELECT COUNT(*) FROM venues_backup_20261202) AS backup_rows,
       (SELECT COUNT(*) FROM venues WHERE is_active) AS active_rows;
-- Log of every change made by this file (old -> new), for the record and for rollback.
CREATE TABLE IF NOT EXISTS venue_changes_20261202 (
  venue_id INTEGER, change TEXT, old_city_slug TEXT, new_city_slug TEXT, slug TEXT,
  old_is_active BOOLEAN, new_is_active BOOLEAN, evidence TEXT, changed_at TIMESTAMPTZ DEFAULT NOW());

-- ═══ 1. READ-ONLY CHECKS ══════════════════════════════════════════════════════════════════════════
-- 1a. The rows this file touches, as they are now. Compare with the report before running anything else.
SELECT id, name, city_slug, slug, postcode, google_place_id, is_active, venue_type FROM venues WHERE id IN (184, 341, 344, 348, 358, 362, 368, 372, 389, 402, 410, 437, 442, 448, 457, 458, 545, 791, 796, 798, 799, 801, 803, 807, 812, 1450, 1454, 1460, 1605, 1610, 1888, 1931, 1950, 1952, 2006)
ORDER BY city_slug, name;
-- 1b. Other permanently closed venues the DB already knows about but that are still active.
SELECT id, name, city_slug, slug, postcode, status FROM venues
 WHERE is_active AND status ILIKE '%closed%' ORDER BY city_slug, name;
-- 1c. Duplicates by google_place_id among active rows (expect 0 after section D).
SELECT google_place_id, array_agg(id ORDER BY id) AS ids, array_agg(name ORDER BY id) AS names
  FROM venues WHERE is_active AND google_place_id IS NOT NULL AND google_place_id <> ''
 GROUP BY google_place_id HAVING COUNT(*) > 1;
-- 1d. Counts per hub before (run again after section D to compare).
SELECT city_slug, COUNT(*) FILTER (WHERE venue_type IS NULL OR venue_type IN ('indoor','pub')) AS soft_play, COUNT(*) AS all_active
  FROM venues WHERE is_active AND city_slug IN ('brighton','worthing','sunderland','hastings','eastbourne','peacehaven','lewes',
  'hartlepool','south-shields','bolton','manchester','wigan','preston','chorley','blackburn','accrington','nottingham','matlock')
 GROUP BY city_slug ORDER BY city_slug;


-- ═══ A. CITY MOVES REQUESTED IN THE BRIEF (verified by postcode) ════════════════════════════════════
-- Run only after the matching 301s (slug-mapping CSV, change_type = move) are deployed.
BEGIN;
-- Magic Castle Soft Play, Peacehaven Leisure Centre: brighton -> peacehaven. BN10 8BB: Lewes district, Peacehaven parish (postcodes.io)
INSERT INTO venue_changes_20261202 (venue_id, change, old_city_slug, new_city_slug, slug, evidence)
  SELECT id, 'move', city_slug, 'peacehaven', slug, 'BN10 8BB: Lewes district, Peacehaven parish (postcodes.io)' FROM venues WHERE id = 1952 AND name = 'Magic Castle Soft Play, Peacehaven Leisure Centre' AND slug = 'magic-castle-soft-play-peacehaven' AND city_slug = 'brighton' AND replace(upper(postcode), ' ', '') = 'BN108BB' AND google_place_id = 'ChIJzeJPz4d930cRWyADl3bW-M4';
UPDATE venues SET city_slug = 'peacehaven', city = 'Peacehaven', county = 'East Sussex', updated_at = NOW()
 WHERE id = 1952 AND name = 'Magic Castle Soft Play, Peacehaven Leisure Centre' AND slug = 'magic-castle-soft-play-peacehaven' AND city_slug = 'brighton' AND replace(upper(postcode), ' ', '') = 'BN108BB' AND google_place_id = 'ChIJzeJPz4d930cRWyADl3bW-M4';
-- Monkey Bizness Lewes: brighton -> lewes. BN8 6JL: Lewes parish, Lewes Bridge ward; Cliffe Industrial Estate
INSERT INTO venue_changes_20261202 (venue_id, change, old_city_slug, new_city_slug, slug, evidence)
  SELECT id, 'move', city_slug, 'lewes', slug, 'BN8 6JL: Lewes parish, Lewes Bridge ward; Cliffe Industrial Estate' FROM venues WHERE id = 791 AND name = 'Monkey Bizness Lewes' AND slug = 'monkey-bizness-lewes' AND city_slug = 'brighton' AND replace(upper(postcode), ' ', '') = 'BN86JL' AND google_place_id = 'ChIJG-ik7upi30cR1jVN-Zp_SQc';
UPDATE venues SET city_slug = 'lewes', city = 'Lewes', county = 'East Sussex', updated_at = NOW()
 WHERE id = 791 AND name = 'Monkey Bizness Lewes' AND slug = 'monkey-bizness-lewes' AND city_slug = 'brighton' AND replace(upper(postcode), ' ', '') = 'BN86JL' AND google_place_id = 'ChIJG-ik7upi30cR1jVN-Zp_SQc';
-- Kids Play ESK Eastbourne: hastings -> eastbourne. BN22 8TR: Eastbourne, St Anthony's ward; Courtlands Rd
INSERT INTO venue_changes_20261202 (venue_id, change, old_city_slug, new_city_slug, slug, evidence)
  SELECT id, 'move', city_slug, 'eastbourne', slug, 'BN22 8TR: Eastbourne, St Anthony''s ward; Courtlands Rd' FROM venues WHERE id = 799 AND name = 'Kids Play ESK Eastbourne' AND slug = 'kids-play-esk-eastbourne' AND city_slug = 'hastings' AND replace(upper(postcode), ' ', '') = 'BN228TR' AND google_place_id = 'ChIJMRaI3C9z30cR0OHsOf2Heho';
UPDATE venues SET city_slug = 'eastbourne', city = 'Eastbourne', county = 'East Sussex', updated_at = NOW()
 WHERE id = 799 AND name = 'Kids Play ESK Eastbourne' AND slug = 'kids-play-esk-eastbourne' AND city_slug = 'hastings' AND replace(upper(postcode), ' ', '') = 'BN228TR' AND google_place_id = 'ChIJMRaI3C9z30cR0OHsOf2Heho';
-- Kosmic Kingdom Hartlepool: sunderland -> hartlepool. TS24 0RN: Hartlepool, Headland & Harbour; High Point Retail Park
INSERT INTO venue_changes_20261202 (venue_id, change, old_city_slug, new_city_slug, slug, evidence)
  SELECT id, 'move', city_slug, 'hartlepool', slug, 'TS24 0RN: Hartlepool, Headland & Harbour; High Point Retail Park' FROM venues WHERE id = 2006 AND name = 'Kosmic Kingdom Hartlepool' AND slug = 'kosmic-kingdom-hartlepool' AND city_slug = 'sunderland' AND replace(upper(postcode), ' ', '') = 'TS240RN' AND google_place_id = 'ChIJdxAcgY31fkgR68x2BKy_SeM';
UPDATE venues SET city_slug = 'hartlepool', city = 'Hartlepool', county = 'County Durham', updated_at = NOW()
 WHERE id = 2006 AND name = 'Kosmic Kingdom Hartlepool' AND slug = 'kosmic-kingdom-hartlepool' AND city_slug = 'sunderland' AND replace(upper(postcode), ' ', '') = 'TS240RN' AND google_place_id = 'ChIJdxAcgY31fkgR68x2BKy_SeM';
-- Jumbo Jim Soft Play: sunderland -> south-shields. NE33 5AG: South Tyneside, Simonside & Rekendyke; 2 Garwood St
INSERT INTO venue_changes_20261202 (venue_id, change, old_city_slug, new_city_slug, slug, evidence)
  SELECT id, 'move', city_slug, 'south-shields', slug, 'NE33 5AG: South Tyneside, Simonside & Rekendyke; 2 Garwood St' FROM venues WHERE id = 442 AND name = 'Jumbo Jim Soft Play' AND slug = 'jumbo-jim-soft-play' AND city_slug = 'sunderland' AND replace(upper(postcode), ' ', '') = 'NE335AG' AND google_place_id = 'ChIJlU1G-g9vfkgRZ_yytrt27M0';
UPDATE venues SET city_slug = 'south-shields', city = 'South Shields', county = 'Tyne and Wear', updated_at = NOW()
 WHERE id = 442 AND name = 'Jumbo Jim Soft Play' AND slug = 'jumbo-jim-soft-play' AND city_slug = 'sunderland' AND replace(upper(postcode), ' ', '') = 'NE335AG' AND google_place_id = 'ChIJlU1G-g9vfkgRZ_yytrt27M0';
-- Expect 5 rows here; if fewer, ROLLBACK and check section 1a.
SELECT COUNT(*) AS moved FROM venue_changes_20261202 WHERE change = 'move' AND venue_id IN (1952, 791, 799, 2006, 442);
COMMIT;  -- or ROLLBACK;

-- ═══ B. SAME TOWNS, NOT IN THE BRIEF (recommended: keeps Peacehaven/Eastbourne together) ════════════
-- Run only after the matching 301s (slug-mapping CSV, change_type = move) are deployed.
BEGIN;
-- Meridian Mayhem: brighton -> peacehaven. BN10 8JQ: Lewes district, Peacehaven parish; replaced Sky High on the same site
INSERT INTO venue_changes_20261202 (venue_id, change, old_city_slug, new_city_slug, slug, evidence)
  SELECT id, 'move', city_slug, 'peacehaven', slug, 'BN10 8JQ: Lewes district, Peacehaven parish; replaced Sky High on the same site' FROM venues WHERE id = 1950 AND name = 'Meridian Mayhem' AND slug = 'meridian-mayhem' AND city_slug = 'brighton' AND replace(upper(postcode), ' ', '') = 'BN108JQ' AND google_place_id = 'ChIJ6dt2IwB930cRshDFpT-Oq9I';
UPDATE venues SET city_slug = 'peacehaven', city = 'Peacehaven', county = 'East Sussex', updated_at = NOW()
 WHERE id = 1950 AND name = 'Meridian Mayhem' AND slug = 'meridian-mayhem' AND city_slug = 'brighton' AND replace(upper(postcode), ' ', '') = 'BN108JQ' AND google_place_id = 'ChIJ6dt2IwB930cRshDFpT-Oq9I';
-- Fort Fun: hastings -> eastbourne. BN22 7LQ: Eastbourne, Devonshire ward
INSERT INTO venue_changes_20261202 (venue_id, change, old_city_slug, new_city_slug, slug, evidence)
  SELECT id, 'move', city_slug, 'eastbourne', slug, 'BN22 7LQ: Eastbourne, Devonshire ward' FROM venues WHERE id = 796 AND name = 'Fort Fun' AND slug = 'fort-fun' AND city_slug = 'hastings' AND replace(upper(postcode), ' ', '') = 'BN227LQ' AND google_place_id = 'ChIJVWDjRZFz30cRBlnSFyogHkg';
UPDATE venues SET city_slug = 'eastbourne', city = 'Eastbourne', county = 'East Sussex', updated_at = NOW()
 WHERE id = 796 AND name = 'Fort Fun' AND slug = 'fort-fun' AND city_slug = 'hastings' AND replace(upper(postcode), ' ', '') = 'BN227LQ' AND google_place_id = 'ChIJVWDjRZFz30cRBlnSFyogHkg';
-- Jump'n Fun Inflatable Park Eastbourne: hastings -> eastbourne. BN21 3NW: Eastbourne, Devonshire ward
INSERT INTO venue_changes_20261202 (venue_id, change, old_city_slug, new_city_slug, slug, evidence)
  SELECT id, 'move', city_slug, 'eastbourne', slug, 'BN21 3NW: Eastbourne, Devonshire ward' FROM venues WHERE id = 801 AND name = 'Jump''n Fun Inflatable Park Eastbourne' AND slug = 'jumpn-fun-inflatable-park-eastbourne' AND city_slug = 'hastings' AND replace(upper(postcode), ' ', '') = 'BN213NW' AND google_place_id = 'ChIJ77V8-N9z30cRMR6fDNIAxIk';
UPDATE venues SET city_slug = 'eastbourne', city = 'Eastbourne', county = 'East Sussex', updated_at = NOW()
 WHERE id = 801 AND name = 'Jump''n Fun Inflatable Park Eastbourne' AND slug = 'jumpn-fun-inflatable-park-eastbourne' AND city_slug = 'hastings' AND replace(upper(postcode), ' ', '') = 'BN213NW' AND google_place_id = 'ChIJ77V8-N9z30cRMR6fDNIAxIk';
-- Leo’s Play Den: hastings -> eastbourne. BN21 3HJ: Eastbourne, Devonshire ward; 1-3 Pevensey Rd
INSERT INTO venue_changes_20261202 (venue_id, change, old_city_slug, new_city_slug, slug, evidence)
  SELECT id, 'move', city_slug, 'eastbourne', slug, 'BN21 3HJ: Eastbourne, Devonshire ward; 1-3 Pevensey Rd' FROM venues WHERE id = 798 AND name = 'Leo’s Play Den' AND slug = 'leos-play-den' AND city_slug = 'hastings' AND replace(upper(postcode), ' ', '') = 'BN213HJ' AND google_place_id = 'ChIJf-gE0RZz30cR8CGQeChv_lk';
UPDATE venues SET city_slug = 'eastbourne', city = 'Eastbourne', county = 'East Sussex', updated_at = NOW()
 WHERE id = 798 AND name = 'Leo’s Play Den' AND slug = 'leos-play-den' AND city_slug = 'hastings' AND replace(upper(postcode), ' ', '') = 'BN213HJ' AND google_place_id = 'ChIJf-gE0RZz30cR8CGQeChv_lk';
-- Expect 4 rows here; if fewer, ROLLBACK and check section 1a.
SELECT COUNT(*) AS moved FROM venue_changes_20261202 WHERE change = 'move' AND venue_id IN (1950, 796, 801, 798);
COMMIT;  -- or ROLLBACK;

-- ═══ C. BOLTON/PRESTON CLUSTER (verified by postcode; 14 URL changes) ═══════════════════════════════
-- Run only after the matching 301s (slug-mapping CSV, change_type = move) are deployed.
BEGIN;
-- ABUK Soft Play Pemberton: bolton -> wigan. WN5 8BP: Wigan, Pemberton ward
INSERT INTO venue_changes_20261202 (venue_id, change, old_city_slug, new_city_slug, slug, evidence)
  SELECT id, 'move', city_slug, 'wigan', slug, 'WN5 8BP: Wigan, Pemberton ward' FROM venues WHERE id = 458 AND name = 'ABUK Soft Play Pemberton' AND slug = 'abuk-soft-play-pemberton-bolton-preston' AND city_slug = 'bolton' AND replace(upper(postcode), ' ', '') = 'WN58BP' AND google_place_id = 'ChIJY7GUaQAPe0gRnXX4fArAXW4';
UPDATE venues SET city_slug = 'wigan', city = 'Wigan', county = 'Greater Manchester', updated_at = NOW()
 WHERE id = 458 AND name = 'ABUK Soft Play Pemberton' AND slug = 'abuk-soft-play-pemberton-bolton-preston' AND city_slug = 'bolton' AND replace(upper(postcode), ' ', '') = 'WN58BP' AND google_place_id = 'ChIJY7GUaQAPe0gRnXX4fArAXW4';
-- Little Buddies Play Centre and Cafe: bolton -> wigan. WN3 4DP: Wigan, Douglas ward
INSERT INTO venue_changes_20261202 (venue_id, change, old_city_slug, new_city_slug, slug, evidence)
  SELECT id, 'move', city_slug, 'wigan', slug, 'WN3 4DP: Wigan, Douglas ward' FROM venues WHERE id = 368 AND name = 'Little Buddies Play Centre and Cafe' AND slug = 'little-buddies-play-centre-and-cafe-bolton-preston' AND city_slug = 'bolton' AND replace(upper(postcode), ' ', '') = 'WN34DP' AND google_place_id = 'ChIJ26chyHkPe0gRCScgRnedHCM';
UPDATE venues SET city_slug = 'wigan', city = 'Wigan', county = 'Greater Manchester', updated_at = NOW()
 WHERE id = 368 AND name = 'Little Buddies Play Centre and Cafe' AND slug = 'little-buddies-play-centre-and-cafe-bolton-preston' AND city_slug = 'bolton' AND replace(upper(postcode), ' ', '') = 'WN34DP' AND google_place_id = 'ChIJ26chyHkPe0gRCScgRnedHCM';
-- Red Robin Wacky Warehouse: bolton -> wigan. WN5 0UJ: Wigan, Douglas ward; Robin Park
INSERT INTO venue_changes_20261202 (venue_id, change, old_city_slug, new_city_slug, slug, evidence)
  SELECT id, 'move', city_slug, 'wigan', slug, 'WN5 0UJ: Wigan, Douglas ward; Robin Park' FROM venues WHERE id = 389 AND name = 'Red Robin Wacky Warehouse' AND slug = 'red-robin-wacky-warehouse-bolton-preston' AND city_slug = 'bolton' AND replace(upper(postcode), ' ', '') = 'WN50UJ' AND google_place_id = 'ChIJD60j5cYPe0gRiP0uvsjCopQ';
UPDATE venues SET city_slug = 'wigan', city = 'Wigan', county = 'Greater Manchester', updated_at = NOW()
 WHERE id = 389 AND name = 'Red Robin Wacky Warehouse' AND slug = 'red-robin-wacky-warehouse-bolton-preston' AND city_slug = 'bolton' AND replace(upper(postcode), ' ', '') = 'WN50UJ' AND google_place_id = 'ChIJD60j5cYPe0gRiP0uvsjCopQ';
-- Run and Jump Wigan: bolton -> wigan. WN3 4FN: Wigan, Douglas ward
INSERT INTO venue_changes_20261202 (venue_id, change, old_city_slug, new_city_slug, slug, evidence)
  SELECT id, 'move', city_slug, 'wigan', slug, 'WN3 4FN: Wigan, Douglas ward' FROM venues WHERE id = 402 AND name = 'Run and Jump Wigan' AND slug = 'run-and-jump-wigan-bolton-preston' AND city_slug = 'bolton' AND replace(upper(postcode), ' ', '') = 'WN34FN' AND google_place_id = 'ChIJJToB7HsPe0gRlSBk-TSYgM4';
UPDATE venues SET city_slug = 'wigan', city = 'Wigan', county = 'Greater Manchester', updated_at = NOW()
 WHERE id = 402 AND name = 'Run and Jump Wigan' AND slug = 'run-and-jump-wigan-bolton-preston' AND city_slug = 'bolton' AND replace(upper(postcode), ' ', '') = 'WN34FN' AND google_place_id = 'ChIJJToB7HsPe0gRlSBk-TSYgM4';
-- Charlie Park: manchester -> wigan. M46 9FD: Wigan borough, Atherton North ward (was under Manchester)
INSERT INTO venue_changes_20261202 (venue_id, change, old_city_slug, new_city_slug, slug, evidence)
  SELECT id, 'move', city_slug, 'wigan', slug, 'M46 9FD: Wigan borough, Atherton North ward (was under Manchester)' FROM venues WHERE id = 348 AND name = 'Charlie Park' AND slug = 'charlie-park-bolton-preston' AND city_slug = 'manchester' AND replace(upper(postcode), ' ', '') = 'M469FD' AND google_place_id = 'ChIJx06AcPcHe0gROVATtoNJeT0';
UPDATE venues SET city_slug = 'wigan', city = 'Wigan', county = 'Greater Manchester', updated_at = NOW()
 WHERE id = 348 AND name = 'Charlie Park' AND slug = 'charlie-park-bolton-preston' AND city_slug = 'manchester' AND replace(upper(postcode), ' ', '') = 'M469FD' AND google_place_id = 'ChIJx06AcPcHe0gROVATtoNJeT0';
-- Poachers Wacky Warehouse: bolton -> preston. PR5 6BA: South Ribble, Bamber Bridge West (post town Preston)
INSERT INTO venue_changes_20261202 (venue_id, change, old_city_slug, new_city_slug, slug, evidence)
  SELECT id, 'move', city_slug, 'preston', slug, 'PR5 6BA: South Ribble, Bamber Bridge West (post town Preston)' FROM venues WHERE id = 448 AND name = 'Poachers Wacky Warehouse' AND slug = 'poachers-wacky-warehouse-bolton-preston' AND city_slug = 'bolton' AND replace(upper(postcode), ' ', '') = 'PR56BA' AND google_place_id = 'ChIJsXTqy21ze0gRzFCtmMfXOGA';
UPDATE venues SET city_slug = 'preston', city = 'Preston', county = 'Lancashire', updated_at = NOW()
 WHERE id = 448 AND name = 'Poachers Wacky Warehouse' AND slug = 'poachers-wacky-warehouse-bolton-preston' AND city_slug = 'bolton' AND replace(upper(postcode), ' ', '') = 'PR56BA' AND google_place_id = 'ChIJsXTqy21ze0gRzFCtmMfXOGA';
-- Rascals Party & Play Centre: bolton -> preston. PR5 4AR: South Ribble, Samlesbury & Walton (post town Preston)
INSERT INTO venue_changes_20261202 (venue_id, change, old_city_slug, new_city_slug, slug, evidence)
  SELECT id, 'move', city_slug, 'preston', slug, 'PR5 4AR: South Ribble, Samlesbury & Walton (post town Preston)' FROM venues WHERE id = 437 AND name = 'Rascals Party & Play Centre' AND slug = 'rascals-party-play-centre-bolton-preston' AND city_slug = 'bolton' AND replace(upper(postcode), ' ', '') = 'PR54AR' AND google_place_id = 'ChIJ--J5qlhye0gR0d-I0SNGVbQ';
UPDATE venues SET city_slug = 'preston', city = 'Preston', county = 'Lancashire', updated_at = NOW()
 WHERE id = 437 AND name = 'Rascals Party & Play Centre' AND slug = 'rascals-party-play-centre-bolton-preston' AND city_slug = 'bolton' AND replace(upper(postcode), ' ', '') = 'PR54AR' AND google_place_id = 'ChIJ--J5qlhye0gR0d-I0SNGVbQ';
-- Jungle World Leyland - Play Park: bolton -> preston. PR25 2DY: South Ribble, Leyland (Broadfield ward); 9 km from Preston
INSERT INTO venue_changes_20261202 (venue_id, change, old_city_slug, new_city_slug, slug, evidence)
  SELECT id, 'move', city_slug, 'preston', slug, 'PR25 2DY: South Ribble, Leyland (Broadfield ward); 9 km from Preston' FROM venues WHERE id = 341 AND name = 'Jungle World Leyland - Play Park' AND slug = 'jungle-world-leyland-play-park-bolton-preston' AND city_slug = 'bolton' AND replace(upper(postcode), ' ', '') = 'PR252DY' AND google_place_id = 'ChIJCeyVOWINe0gR4swwjLTJoio';
UPDATE venues SET city_slug = 'preston', city = 'Preston', county = 'Lancashire', updated_at = NOW()
 WHERE id = 341 AND name = 'Jungle World Leyland - Play Park' AND slug = 'jungle-world-leyland-play-park-bolton-preston' AND city_slug = 'bolton' AND replace(upper(postcode), ' ', '') = 'PR252DY' AND google_place_id = 'ChIJCeyVOWINe0gR4swwjLTJoio';
-- The Secret Garden Play Cafe: bolton -> chorley. PR7 1NL: Chorley, Chorley North West
INSERT INTO venue_changes_20261202 (venue_id, change, old_city_slug, new_city_slug, slug, evidence)
  SELECT id, 'move', city_slug, 'chorley', slug, 'PR7 1NL: Chorley, Chorley North West' FROM venues WHERE id = 457 AND name = 'The Secret Garden Play Cafe' AND slug = 'the-secret-garden-play-cafe-bolton-preston' AND city_slug = 'bolton' AND replace(upper(postcode), ' ', '') = 'PR71NL' AND google_place_id = 'ChIJgQ55e-0Ne0gRGOFICe50HsA';
UPDATE venues SET city_slug = 'chorley', city = 'Chorley', county = 'Lancashire', updated_at = NOW()
 WHERE id = 457 AND name = 'The Secret Garden Play Cafe' AND slug = 'the-secret-garden-play-cafe-bolton-preston' AND city_slug = 'bolton' AND replace(upper(postcode), ' ', '') = 'PR71NL' AND google_place_id = 'ChIJgQ55e-0Ne0gRGOFICe50HsA';
-- Tiny Rockers: bolton -> chorley. PR7 7EZ: Chorley borough, Euxton (Buckshaw Village)
INSERT INTO venue_changes_20261202 (venue_id, change, old_city_slug, new_city_slug, slug, evidence)
  SELECT id, 'move', city_slug, 'chorley', slug, 'PR7 7EZ: Chorley borough, Euxton (Buckshaw Village)' FROM venues WHERE id = 358 AND name = 'Tiny Rockers' AND slug = 'tiny-rockers-bolton-preston' AND city_slug = 'bolton' AND replace(upper(postcode), ' ', '') = 'PR77EZ' AND google_place_id = 'ChIJ99VEVRsNe0gRx5l3Unax6JQ';
UPDATE venues SET city_slug = 'chorley', city = 'Chorley', county = 'Lancashire', updated_at = NOW()
 WHERE id = 358 AND name = 'Tiny Rockers' AND slug = 'tiny-rockers-bolton-preston' AND city_slug = 'bolton' AND replace(upper(postcode), ' ', '') = 'PR77EZ' AND google_place_id = 'ChIJ99VEVRsNe0gRx5l3Unax6JQ';
-- Wiggleworks Playspace: bolton -> chorley. PR7 5BW: Chorley borough, Coppull
INSERT INTO venue_changes_20261202 (venue_id, change, old_city_slug, new_city_slug, slug, evidence)
  SELECT id, 'move', city_slug, 'chorley', slug, 'PR7 5BW: Chorley borough, Coppull' FROM venues WHERE id = 372 AND name = 'Wiggleworks Playspace' AND slug = 'wiggleworks-playspace-bolton-preston' AND city_slug = 'bolton' AND replace(upper(postcode), ' ', '') = 'PR75BW' AND google_place_id = 'ChIJPbUxlHMNe0gRjKNM6hWEpZ8';
UPDATE venues SET city_slug = 'chorley', city = 'Chorley', county = 'Lancashire', updated_at = NOW()
 WHERE id = 372 AND name = 'Wiggleworks Playspace' AND slug = 'wiggleworks-playspace-bolton-preston' AND city_slug = 'bolton' AND replace(upper(postcode), ' ', '') = 'PR75BW' AND google_place_id = 'ChIJPbUxlHMNe0gRjKNM6hWEpZ8';
-- Funtazia Softplay: bolton -> blackburn. BB1 1DE: Blackburn with Darwen, Blackburn Central
INSERT INTO venue_changes_20261202 (venue_id, change, old_city_slug, new_city_slug, slug, evidence)
  SELECT id, 'move', city_slug, 'blackburn', slug, 'BB1 1DE: Blackburn with Darwen, Blackburn Central' FROM venues WHERE id = 362 AND name = 'Funtazia Softplay' AND slug = 'funtazia-softplay-bolton-preston' AND city_slug = 'bolton' AND replace(upper(postcode), ' ', '') = 'BB11DE' AND google_place_id = 'ChIJ__-PAsafe0gRQf7UUuPoJVA';
UPDATE venues SET city_slug = 'blackburn', city = 'Blackburn', county = 'Lancashire', updated_at = NOW()
 WHERE id = 362 AND name = 'Funtazia Softplay' AND slug = 'funtazia-softplay-bolton-preston' AND city_slug = 'bolton' AND replace(upper(postcode), ' ', '') = 'BB11DE' AND google_place_id = 'ChIJ__-PAsafe0gRQf7UUuPoJVA';
-- Temple of Fun: bolton -> blackburn. BB3 1LS: Blackburn with Darwen, Darwen West
INSERT INTO venue_changes_20261202 (venue_id, change, old_city_slug, new_city_slug, slug, evidence)
  SELECT id, 'move', city_slug, 'blackburn', slug, 'BB3 1LS: Blackburn with Darwen, Darwen West' FROM venues WHERE id = 344 AND name = 'Temple of Fun' AND slug = 'temple-of-fun-bolton-preston' AND city_slug = 'bolton' AND replace(upper(postcode), ' ', '') = 'BB31LS' AND google_place_id = 'ChIJwQaYtQ-he0gRzwX1B8Hxp1c';
UPDATE venues SET city_slug = 'blackburn', city = 'Blackburn', county = 'Lancashire', updated_at = NOW()
 WHERE id = 344 AND name = 'Temple of Fun' AND slug = 'temple-of-fun-bolton-preston' AND city_slug = 'bolton' AND replace(upper(postcode), ' ', '') = 'BB31LS' AND google_place_id = 'ChIJwQaYtQ-he0gRzwX1B8Hxp1c';
-- Playtime Play Centre: bolton -> accrington. BB5 3JP: Hyndburn, Immanuel ward (Accrington)
INSERT INTO venue_changes_20261202 (venue_id, change, old_city_slug, new_city_slug, slug, evidence)
  SELECT id, 'move', city_slug, 'accrington', slug, 'BB5 3JP: Hyndburn, Immanuel ward (Accrington)' FROM venues WHERE id = 410 AND name = 'Playtime Play Centre' AND slug = 'playtime-play-centre-bolton-preston' AND city_slug = 'bolton' AND replace(upper(postcode), ' ', '') = 'BB53JP' AND google_place_id = 'ChIJbe0O6TOfe0gRxM-Y1_G1VXc';
UPDATE venues SET city_slug = 'accrington', city = 'Accrington', county = 'Lancashire', updated_at = NOW()
 WHERE id = 410 AND name = 'Playtime Play Centre' AND slug = 'playtime-play-centre-bolton-preston' AND city_slug = 'bolton' AND replace(upper(postcode), ' ', '') = 'BB53JP' AND google_place_id = 'ChIJbe0O6TOfe0gRxM-Y1_G1VXc';
-- Expect 14 rows here; if fewer, ROLLBACK and check section 1a.
SELECT COUNT(*) AS moved FROM venue_changes_20261202 WHERE change = 'move' AND venue_id IN (458, 368, 389, 402, 348, 448, 437, 341, 457, 358, 372, 362, 344, 410);
COMMIT;  -- or ROLLBACK;

-- ═══ D. RETIRE: duplicates and a hire firm (is_active = false; NEEDS DAVID'S APPROVAL) ═════════════════
-- Soft retire, as every earlier clean-up did: the row stays (reviews, history), the page stops rendering and
-- its URL 301s (slug-mapping CSV, change_type = retire). Run after those 301s are deployed. Uncomment to run.
-- BEGIN;
-- 1888 sunderland/jumbo-jim [Jumbo Jim]: duplicate of 442 Jumbo Jim Soft Play: same address 2 Garwood St, South Shields NE33 5AG; 1888 has no postcode field and no place id
-- INSERT INTO venue_changes_20261202 (venue_id, change, old_city_slug, slug, old_is_active, new_is_active, evidence)
--   SELECT id, 'retire', city_slug, slug, is_active, false, 'duplicate of 442 Jumbo Jim Soft Play: same address 2 Garwood St, South Shields NE33 5AG; 1888 has no postcode field and no place id' FROM venues WHERE id = 1888 AND name = 'Jumbo Jim' AND slug = 'jumbo-jim' AND city_slug = 'sunderland' AND is_active;
-- UPDATE venues SET is_active = false, updated_at = NOW(),
--   notes = concat_ws(E'\n', NULLIF(notes, ''), 'Retired 2026-12-02: duplicate of 442 Jumbo Jim Soft Play: same address 2 Garwood St, South Shields NE33 5AG; 1888 has no postcode field and no place id')
--  WHERE id = 1888 AND name = 'Jumbo Jim' AND slug = 'jumbo-jim' AND city_slug = 'sunderland' AND is_active;
-- 1931 nottingham/little-moos-play-barn [Little Moos Play Barn]: duplicate of 535 Little Moo's Play Barn: same address 100 Nottingham Rd, Somercotes DE55 4LY; 1931 has no place id
-- INSERT INTO venue_changes_20261202 (venue_id, change, old_city_slug, slug, old_is_active, new_is_active, evidence)
--   SELECT id, 'retire', city_slug, slug, is_active, false, 'duplicate of 535 Little Moo''s Play Barn: same address 100 Nottingham Rd, Somercotes DE55 4LY; 1931 has no place id' FROM venues WHERE id = 1931 AND name = 'Little Moos Play Barn' AND slug = 'little-moos-play-barn' AND city_slug = 'nottingham' AND replace(upper(postcode), ' ', '') = 'DE554LY' AND is_active;
-- UPDATE venues SET is_active = false, updated_at = NOW(),
--   notes = concat_ws(E'\n', NULLIF(notes, ''), 'Retired 2026-12-02: duplicate of 535 Little Moo''s Play Barn: same address 100 Nottingham Rd, Somercotes DE55 4LY; 1931 has no place id')
--  WHERE id = 1931 AND name = 'Little Moos Play Barn' AND slug = 'little-moos-play-barn' AND city_slug = 'nottingham' AND replace(upper(postcode), ' ', '') = 'DE554LY' AND is_active;
-- 545 nottingham/cyril-s-nut-hut-nottingham [Cyril’s nut hut]: duplicate of 541 Cyrils Fun House: same venue under its older name (3 Acton Rd, Long Eaton NG10 1FR; FSA lists it as Cyril's Fun House)
-- INSERT INTO venue_changes_20261202 (venue_id, change, old_city_slug, slug, old_is_active, new_is_active, evidence)
--   SELECT id, 'retire', city_slug, slug, is_active, false, 'duplicate of 541 Cyrils Fun House: same venue under its older name (3 Acton Rd, Long Eaton NG10 1FR; FSA lists it as Cyril''s Fun House)' FROM venues WHERE id = 545 AND name = 'Cyril’s nut hut' AND slug = 'cyril-s-nut-hut-nottingham' AND city_slug = 'nottingham' AND replace(upper(postcode), ' ', '') = 'NG101FR' AND google_place_id = 'ChIJ3W05eezoeUgRLavUn8hV6cE' AND is_active;
-- UPDATE venues SET is_active = false, updated_at = NOW(),
--   notes = concat_ws(E'\n', NULLIF(notes, ''), 'Retired 2026-12-02: duplicate of 541 Cyrils Fun House: same venue under its older name (3 Acton Rd, Long Eaton NG10 1FR; FSA lists it as Cyril''s Fun House)')
--  WHERE id = 545 AND name = 'Cyril’s nut hut' AND slug = 'cyril-s-nut-hut-nottingham' AND city_slug = 'nottingham' AND replace(upper(postcode), ' ', '') = 'NG101FR' AND google_place_id = 'ChIJ3W05eezoeUgRLavUn8hV6cE' AND is_active;
-- 807 hastings/leo-leisure [Leo Leisure]: Leo Leisure is the bingo/arcade/diner complex at 3 Pevensey Rd; its soft play is listed separately as 798 Leo's Play Den
-- INSERT INTO venue_changes_20261202 (venue_id, change, old_city_slug, slug, old_is_active, new_is_active, evidence)
--   SELECT id, 'retire', city_slug, slug, is_active, false, 'Leo Leisure is the bingo/arcade/diner complex at 3 Pevensey Rd; its soft play is listed separately as 798 Leo''s Play Den' FROM venues WHERE id = 807 AND name = 'Leo Leisure' AND slug = 'leo-leisure' AND city_slug = 'hastings' AND replace(upper(postcode), ' ', '') = 'BN213HJ' AND google_place_id = 'ChIJISxxxPBz30cRcg6_LKIhqB4' AND is_active;
-- UPDATE venues SET is_active = false, updated_at = NOW(),
--   notes = concat_ws(E'\n', NULLIF(notes, ''), 'Retired 2026-12-02: Leo Leisure is the bingo/arcade/diner complex at 3 Pevensey Rd; its soft play is listed separately as 798 Leo''s Play Den')
--  WHERE id = 807 AND name = 'Leo Leisure' AND slug = 'leo-leisure' AND city_slug = 'hastings' AND replace(upper(postcode), ' ', '') = 'BN213HJ' AND google_place_id = 'ChIJISxxxPBz30cRcg6_LKIhqB4' AND is_active;
-- 184 york/york-soft-play-hire-york [York Soft Play Hire]: York Soft Play Hire: mobile soft play hire delivered to homes, no fixed centre (directory listings: delivery and collection across York)
-- INSERT INTO venue_changes_20261202 (venue_id, change, old_city_slug, slug, old_is_active, new_is_active, evidence)
--   SELECT id, 'retire', city_slug, slug, is_active, false, 'York Soft Play Hire: mobile soft play hire delivered to homes, no fixed centre (directory listings: delivery and collection across York)' FROM venues WHERE id = 184 AND name = 'York Soft Play Hire' AND slug = 'york-soft-play-hire-york' AND city_slug = 'york' AND replace(upper(postcode), ' ', '') = 'YO329RQ' AND google_place_id = 'ChIJr_bDEBkyeUgRTvF2v_e-bDs' AND is_active;
-- UPDATE venues SET is_active = false, updated_at = NOW(),
--   notes = concat_ws(E'\n', NULLIF(notes, ''), 'Retired 2026-12-02: York Soft Play Hire: mobile soft play hire delivered to homes, no fixed centre (directory listings: delivery and collection across York)')
--  WHERE id = 184 AND name = 'York Soft Play Hire' AND slug = 'york-soft-play-hire-york' AND city_slug = 'york' AND replace(upper(postcode), ' ', '') = 'YO329RQ' AND google_place_id = 'ChIJr_bDEBkyeUgRTvF2v_e-bDs' AND is_active;
-- SELECT COUNT(*) AS retired FROM venue_changes_20261202 WHERE change = 'retire';  -- expect 5
-- COMMIT;

-- ═══ E. HARD DELETE (OPTIONAL; NEEDS DAVID'S APPROVAL; IRREVERSIBLE except from the backup) ═══════════════
-- These rows are ALREADY inactive (phase8-01, 25 Nov): they are not on the site and their old URLs already
-- 301 (data/redirects.json). Deleting them changes nothing visible; it removes history and, via
-- ON DELETE CASCADE, any reviews/pricing/sessions/photos rows. Recommendation: leave them inactive.
-- Restore from backup:  INSERT INTO venues SELECT * FROM venues_backup_20261202 WHERE id IN (...);
-- DELETE FROM venues WHERE id = 803 AND slug = 'sky-high-trampoline-park' AND is_active = false;  -- Sky High Trampoline Park: permanently closed; Meridian Mayhem (1950) now runs the site
-- DELETE FROM venues WHERE id = 812 AND slug = 'the-hub-peacehaven' AND is_active = false;  -- The Hub Peacehaven: community hub, not soft play
-- DELETE FROM venues WHERE id = 1605 AND slug = 'peacehaven-leisure-centre-hastings' AND is_active = false;  -- Peacehaven Leisure Centre: building listing; its soft play is 1952 Magic Castle
-- DELETE FROM venues WHERE id = 1610 AND slug = 'seaside-rec-playground-hastings' AND is_active = false;  -- Seaside Rec: outdoor playground (Eastbourne)
-- DELETE FROM venues WHERE id = 1454 AND slug = 'leisure-centre-playground-brighton' AND is_active = false;  -- outdoor playground (Worthing)
-- DELETE FROM venues WHERE id = 1460 AND slug = 'speedyinflatables-bouncy-castle-sussex-soft-play-hire-brighton' AND is_active = false;  -- bouncy castle hire
-- DELETE FROM venues WHERE id = 1450 AND slug = 'bounce-about-sussex-bouncy-castle-soft-play-hire-brighton' AND is_active = false;  -- bouncy castle hire
-- And, only if section D ran and you want those gone too (same caveats):
-- DELETE FROM venues WHERE id = 1888 AND slug = 'jumbo-jim' AND is_active = false;
-- DELETE FROM venues WHERE id = 1931 AND slug = 'little-moos-play-barn' AND is_active = false;
-- DELETE FROM venues WHERE id = 545 AND slug = 'cyril-s-nut-hut-nottingham' AND is_active = false;
-- DELETE FROM venues WHERE id = 807 AND slug = 'leo-leisure' AND is_active = false;
-- DELETE FROM venues WHERE id = 184 AND slug = 'york-soft-play-hire-york' AND is_active = false;

-- ═══ F. SLUG RENAMES (AUDIT ONLY: DO NOT RUN YET) ══════════════════════════════════════════════════
-- Proposed in scripts/slug-mapping-2026-12-02.csv (change_type = rename). Muse adds the 301s first; then:
-- UPDATE venues SET slug = '5-alive', updated_at = NOW() WHERE id = 188 AND name = '5 Alive Bradford Adventure Soft Play Centre' AND slug = '5-alive-bradford-adventure-soft-play-centre-indoor-football-see-website-for-operating-hours' AND city_slug = 'bradford' AND replace(upper(postcode), ' ', '') = 'BD80HR' AND google_place_id = 'ChIJ2ZGScZnne0gRymOivVjSZJo';
-- UPDATE venues SET slug = 'airhop-adventure-trampoline-park', updated_at = NOW() WHERE id = 1119 AND name = 'AirHop Adventure & Trampoline Park Birmingham (Formerly Rush)' AND slug = 'airhop-adventure-trampoline-park-birmingham-formerly-rush-birmingham' AND city_slug = 'birmingham' AND replace(upper(postcode), ' ', '') = 'B303DZ';
-- UPDATE venues SET slug = 'bcp-kings-park-leisure-centre', updated_at = NOW() WHERE id = 1412 AND name = 'BCP Leisure, Kings Park Leisure and Learning Centre' AND slug = 'bcp-leisure-kings-park-leisure-and-learning-centre-bournemouth' AND city_slug = 'bournemouth' AND replace(upper(postcode), ' ', '') = 'BH76JD' AND google_place_id = 'ChIJn2-Bp2ufc0gRrp9z6H-Ln5A';
-- UPDATE venues SET slug = 'the-hidden-village-keighley', updated_at = NOW() WHERE id = 1258 AND name = 'The Hidden Village Keighley' AND slug = 'the-hidden-village-keighley-role-play-village-sensory-room-caf' AND city_slug = 'bradford' AND replace(upper(postcode), ' ', '') = 'BD213AF';
-- UPDATE venues SET slug = 'tumbles-at-portobello', updated_at = NOW() WHERE id = 467 AND name = 'Tumbles at Portobello Gymnastics and Softplay Centre' AND slug = 'tumbles-at-portobello-gymnastics-and-softplay-centre-edinburgh' AND city_slug = 'edinburgh' AND replace(upper(postcode), ' ', '') = 'EH151DR' AND google_place_id = 'ChIJ35K9abO5h0gRjtidm7kavKU';
-- UPDATE venues SET slug = 'wonder-world-leith', updated_at = NOW() WHERE id = 465 AND name = 'Wonder World Soft Play Edinburgh (Leith)' AND slug = 'wonder-world-soft-play-and-kids-group-party-venue-edinburgh-leith-edinburgh' AND city_slug = 'edinburgh' AND replace(upper(postcode), ' ', '') = 'EH68HU' AND google_place_id = 'ChIJndFrOwy4h0gRFccbtZXghBg';
-- UPDATE venues SET slug = 'wonder-world-east-kilbride', updated_at = NOW() WHERE id = 381 AND name = 'Wonder World Soft Play East Kilbride' AND slug = 'wonder-world-soft-play-and-kids-group-party-venue-east-kilbride-glasgow' AND city_slug = 'glasgow' AND replace(upper(postcode), ' ', '') = 'G745BA' AND google_place_id = 'ChIJb-y8AKw4iEgRPBFboedWT_I';
-- UPDATE venues SET slug = 'grass-hoppers-tingley', updated_at = NOW() WHERE id = 108 AND name = 'Grass Hoppers Indoor & Outdoor Play (Tingley Garden Centre)' AND slug = 'grass-hoppers-indoor-outdoor-play-tingley-garden-centre-leeds' AND city_slug = 'leeds' AND replace(upper(postcode), ' ', '') = 'WF31SL' AND google_place_id = 'ChIJy3JTd6tfeUgRNV1KmF5MxVM';
-- UPDATE venues SET slug = '360-play', updated_at = NOW() WHERE id = 576 AND name = '360 Play Leicester' AND slug = '360-play-leicester-family-entertainment-centre-and-party-venue-leicester' AND city_slug = 'leicester' AND replace(upper(postcode), ' ', '') = 'LE191JZ' AND google_place_id = 'ChIJTUOxywFed0gRCaSWiJ-HzFA';
-- UPDATE venues SET slug = 'tots-play-blaby', updated_at = NOW() WHERE id = 601 AND name = 'Tots Play Blaby, Whetstone & Desford' AND slug = 'tots-play-baby-development-and-toddler-classes-blaby-whetstone-desford-leicester' AND city_slug = 'leicester' AND replace(upper(postcode), ' ', '') = 'LE86LS' AND google_place_id = 'ChIJMSjdy8pdd0gR_V-Rya9xc1s';
-- UPDATE venues SET slug = 'freestyle-trampoline-park', updated_at = NOW() WHERE id = 563 AND name = 'Freestyle Trampoline Park, Soft Play and Inflatable' AND slug = 'freestyle-trampoline-park-soft-play-and-inflatable-nottingham' AND city_slug = 'nottingham' AND replace(upper(postcode), ' ', '') = 'NG177LJ' AND google_place_id = 'ChIJn1uyJMiVeUgRH2K1G1ZrIpE';
-- UPDATE venues SET slug = '360-play-basildon', updated_at = NOW() WHERE id = 811 AND name = '360 Play Basildon' AND slug = '360-play-basildon-family-entertainment-centre-and-party-venue' AND city_slug = 'southend' AND replace(upper(postcode), ' ', '') = 'SS143WB' AND google_place_id = 'ChIJ45Hq6aTG2EcRyhsZTv3_o_E';

-- ═══ ROLLBACK ══════════════════════════════════════════════════════════════════════════════════════
-- Moves/retires (columns this file changes), from the backup:
-- UPDATE venues v SET city_slug = b.city_slug, city = b.city, county = b.county, is_active = b.is_active,
--        notes = b.notes, slug = b.slug, updated_at = NOW()
--   FROM venues_backup_20261202 b WHERE v.id = b.id AND v.id IN (SELECT venue_id FROM venue_changes_20261202);
-- Deleted rows: INSERT INTO venues SELECT * FROM venues_backup_20261202 WHERE id IN (...);
-- Then npm run data:rebuild, and revert the matching redirects.

