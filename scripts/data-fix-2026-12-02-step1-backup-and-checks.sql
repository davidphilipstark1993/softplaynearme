-- Part of the 2 Dec 2026 data fixes; full notes in scripts/fix-softplay-data-2026-12-02.sql and reports/data-fixes-2026-12-02.md.
-- STEP 1: backup + read-only checks. Safe to run any time.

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


