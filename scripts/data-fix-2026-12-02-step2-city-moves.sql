-- Part of the 2 Dec 2026 data fixes; full notes in scripts/fix-softplay-data-2026-12-02.sql and reports/data-fixes-2026-12-02.md.
-- STEP 2: city moves (sections A, B, C). ONLY after the redirects PR is merged AND deployed.
-- Each section is its own transaction; each prints how many rows it moved (expect 5, 4, 14).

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

