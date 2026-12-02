-- Part of the 2 Dec 2026 data fixes; full notes in scripts/fix-softplay-data-2026-12-02.sql and reports/data-fixes-2026-12-02.md.
-- STEP 3: retire 5 rows (is_active = false). ONLY if David approves, and after the redirects PR is deployed.

-- ═══ D. RETIRE: duplicates and a hire firm (is_active = false; NEEDS DAVID'S APPROVAL) ═════════════════
-- Soft retire, as every earlier clean-up did: the row stays (reviews, history), the page stops rendering and
-- its URL 301s (slug-mapping CSV, change_type = retire). Run after those 301s are deployed. 
BEGIN;
-- 1888 sunderland/jumbo-jim [Jumbo Jim]: duplicate of 442 Jumbo Jim Soft Play: same address 2 Garwood St, South Shields NE33 5AG; 1888 has no postcode field and no place id
INSERT INTO venue_changes_20261202 (venue_id, change, old_city_slug, slug, old_is_active, new_is_active, evidence)
  SELECT id, 'retire', city_slug, slug, is_active, false, 'duplicate of 442 Jumbo Jim Soft Play: same address 2 Garwood St, South Shields NE33 5AG; 1888 has no postcode field and no place id' FROM venues WHERE id = 1888 AND name = 'Jumbo Jim' AND slug = 'jumbo-jim' AND city_slug = 'sunderland' AND is_active;
UPDATE venues SET is_active = false, updated_at = NOW(),
  notes = concat_ws(E'\n', NULLIF(notes, ''), 'Retired 2026-12-02: duplicate of 442 Jumbo Jim Soft Play: same address 2 Garwood St, South Shields NE33 5AG; 1888 has no postcode field and no place id')
 WHERE id = 1888 AND name = 'Jumbo Jim' AND slug = 'jumbo-jim' AND city_slug = 'sunderland' AND is_active;
-- 1931 nottingham/little-moos-play-barn [Little Moos Play Barn]: duplicate of 535 Little Moo's Play Barn: same address 100 Nottingham Rd, Somercotes DE55 4LY; 1931 has no place id
INSERT INTO venue_changes_20261202 (venue_id, change, old_city_slug, slug, old_is_active, new_is_active, evidence)
  SELECT id, 'retire', city_slug, slug, is_active, false, 'duplicate of 535 Little Moo''s Play Barn: same address 100 Nottingham Rd, Somercotes DE55 4LY; 1931 has no place id' FROM venues WHERE id = 1931 AND name = 'Little Moos Play Barn' AND slug = 'little-moos-play-barn' AND city_slug = 'nottingham' AND replace(upper(postcode), ' ', '') = 'DE554LY' AND is_active;
UPDATE venues SET is_active = false, updated_at = NOW(),
  notes = concat_ws(E'\n', NULLIF(notes, ''), 'Retired 2026-12-02: duplicate of 535 Little Moo''s Play Barn: same address 100 Nottingham Rd, Somercotes DE55 4LY; 1931 has no place id')
 WHERE id = 1931 AND name = 'Little Moos Play Barn' AND slug = 'little-moos-play-barn' AND city_slug = 'nottingham' AND replace(upper(postcode), ' ', '') = 'DE554LY' AND is_active;
-- 545 nottingham/cyril-s-nut-hut-nottingham [Cyril’s nut hut]: duplicate of 541 Cyrils Fun House: same venue under its older name (3 Acton Rd, Long Eaton NG10 1FR; FSA lists it as Cyril's Fun House)
INSERT INTO venue_changes_20261202 (venue_id, change, old_city_slug, slug, old_is_active, new_is_active, evidence)
  SELECT id, 'retire', city_slug, slug, is_active, false, 'duplicate of 541 Cyrils Fun House: same venue under its older name (3 Acton Rd, Long Eaton NG10 1FR; FSA lists it as Cyril''s Fun House)' FROM venues WHERE id = 545 AND name = 'Cyril’s nut hut' AND slug = 'cyril-s-nut-hut-nottingham' AND city_slug = 'nottingham' AND replace(upper(postcode), ' ', '') = 'NG101FR' AND google_place_id = 'ChIJ3W05eezoeUgRLavUn8hV6cE' AND is_active;
UPDATE venues SET is_active = false, updated_at = NOW(),
  notes = concat_ws(E'\n', NULLIF(notes, ''), 'Retired 2026-12-02: duplicate of 541 Cyrils Fun House: same venue under its older name (3 Acton Rd, Long Eaton NG10 1FR; FSA lists it as Cyril''s Fun House)')
 WHERE id = 545 AND name = 'Cyril’s nut hut' AND slug = 'cyril-s-nut-hut-nottingham' AND city_slug = 'nottingham' AND replace(upper(postcode), ' ', '') = 'NG101FR' AND google_place_id = 'ChIJ3W05eezoeUgRLavUn8hV6cE' AND is_active;
-- 807 hastings/leo-leisure [Leo Leisure]: Leo Leisure is the bingo/arcade/diner complex at 3 Pevensey Rd; its soft play is listed separately as 798 Leo's Play Den
INSERT INTO venue_changes_20261202 (venue_id, change, old_city_slug, slug, old_is_active, new_is_active, evidence)
  SELECT id, 'retire', city_slug, slug, is_active, false, 'Leo Leisure is the bingo/arcade/diner complex at 3 Pevensey Rd; its soft play is listed separately as 798 Leo''s Play Den' FROM venues WHERE id = 807 AND name = 'Leo Leisure' AND slug = 'leo-leisure' AND city_slug = 'hastings' AND replace(upper(postcode), ' ', '') = 'BN213HJ' AND google_place_id = 'ChIJISxxxPBz30cRcg6_LKIhqB4' AND is_active;
UPDATE venues SET is_active = false, updated_at = NOW(),
  notes = concat_ws(E'\n', NULLIF(notes, ''), 'Retired 2026-12-02: Leo Leisure is the bingo/arcade/diner complex at 3 Pevensey Rd; its soft play is listed separately as 798 Leo''s Play Den')
 WHERE id = 807 AND name = 'Leo Leisure' AND slug = 'leo-leisure' AND city_slug = 'hastings' AND replace(upper(postcode), ' ', '') = 'BN213HJ' AND google_place_id = 'ChIJISxxxPBz30cRcg6_LKIhqB4' AND is_active;
-- 184 york/york-soft-play-hire-york [York Soft Play Hire]: York Soft Play Hire: mobile soft play hire delivered to homes, no fixed centre (directory listings: delivery and collection across York)
INSERT INTO venue_changes_20261202 (venue_id, change, old_city_slug, slug, old_is_active, new_is_active, evidence)
  SELECT id, 'retire', city_slug, slug, is_active, false, 'York Soft Play Hire: mobile soft play hire delivered to homes, no fixed centre (directory listings: delivery and collection across York)' FROM venues WHERE id = 184 AND name = 'York Soft Play Hire' AND slug = 'york-soft-play-hire-york' AND city_slug = 'york' AND replace(upper(postcode), ' ', '') = 'YO329RQ' AND google_place_id = 'ChIJr_bDEBkyeUgRTvF2v_e-bDs' AND is_active;
UPDATE venues SET is_active = false, updated_at = NOW(),
  notes = concat_ws(E'\n', NULLIF(notes, ''), 'Retired 2026-12-02: York Soft Play Hire: mobile soft play hire delivered to homes, no fixed centre (directory listings: delivery and collection across York)')
 WHERE id = 184 AND name = 'York Soft Play Hire' AND slug = 'york-soft-play-hire-york' AND city_slug = 'york' AND replace(upper(postcode), ' ', '') = 'YO329RQ' AND google_place_id = 'ChIJr_bDEBkyeUgRTvF2v_e-bDs' AND is_active;
SELECT COUNT(*) AS retired FROM venue_changes_20261202 WHERE change = 'retire';  -- expect 5
COMMIT;


