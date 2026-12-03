// Phase 20-01: schema for "first month free" Premium trials, the once-per-venue checks
// (lib/premiumTrial.ts), real visitor tracking for the /admin/subscribers report, and the
// forwarded flag for /admin/enquiries.
// Additive only (new table, new nullable columns); safe to run before the code deploys.
//
//   node scripts/migrations/phase20-01-premium-trials.mjs            # dry run: prints the SQL
//   node scripts/migrations/phase20-01-premium-trials.mjs --execute  # applies it
// Undo: DROP TABLE premium_trials; ALTER TABLE venues DROP COLUMN trial_ends_at;
//       ALTER TABLE venue_claims DROP COLUMN trial_offered, DROP COLUMN trial_refused_reason,
//         DROP COLUMN subscription_status, DROP COLUMN trial_ends_at;
//       ALTER TABLE venue_page_events DROP COLUMN source;
//       ALTER TABLE venue_enquiries DROP COLUMN forwarded_at;
import { getPool, EXECUTE } from './_lib.mjs'

export const SQL = [
  `CREATE TABLE IF NOT EXISTS premium_trials (
     id                     SERIAL PRIMARY KEY,
     venue_id               INTEGER,
     claim_id               INTEGER,
     email                  VARCHAR(160) NOT NULL,
     venue_name             VARCHAR(255),
     venue_name_norm        VARCHAR(255),
     postcode_norm          VARCHAR(10),
     city_slug              VARCHAR(100),
     venue_slug             VARCHAR(255),
     stripe_customer_id     VARCHAR(50),
     stripe_subscription_id VARCHAR(50) NOT NULL UNIQUE,
     payment_fingerprint    VARCHAR(64),
     trial_ends_at          TIMESTAMPTZ,
     ended_early            BOOLEAN NOT NULL DEFAULT false,
     flag                   TEXT,
     started_at             TIMESTAMPTZ NOT NULL DEFAULT now()
   )`,
  `CREATE INDEX IF NOT EXISTS idx_premium_trials_venue ON premium_trials(venue_id)`,
  `CREATE INDEX IF NOT EXISTS idx_premium_trials_email ON premium_trials(email)`,
  `CREATE INDEX IF NOT EXISTS idx_premium_trials_postcode ON premium_trials(postcode_norm)`,
  `CREATE INDEX IF NOT EXISTS idx_premium_trials_fingerprint ON premium_trials(payment_fingerprint)`,
  `ALTER TABLE venues ADD COLUMN IF NOT EXISTS trial_ends_at TIMESTAMPTZ`,
  `ALTER TABLE venue_claims ADD COLUMN IF NOT EXISTS trial_offered BOOLEAN`,
  `ALTER TABLE venue_claims ADD COLUMN IF NOT EXISTS trial_refused_reason TEXT`,
  `ALTER TABLE venue_claims ADD COLUMN IF NOT EXISTS subscription_status VARCHAR(20)`,
  `ALTER TABLE venue_claims ADD COLUMN IF NOT EXISTS trial_ends_at TIMESTAMPTZ`,
  // 'view' rows are server renders (ISR rebuilds, bots); 'page_view' rows are real browser
  // visits from components/venue/VisitBeacon.tsx, with where the visitor came from.
  `ALTER TABLE venue_page_events ADD COLUMN IF NOT EXISTS source VARCHAR(20)`,
  `CREATE INDEX IF NOT EXISTS idx_venue_page_events_type_venue_date ON venue_page_events(event_type, venue_id, created_at)`,
  // /admin/enquiries: when the admin passed a parent's message on to the venue.
  `ALTER TABLE venue_enquiries ADD COLUMN IF NOT EXISTS forwarded_at TIMESTAMPTZ`,
]

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  const pool = await getPool()
  if (!EXECUTE) {
    console.log(SQL.join(';\n\n') + ';\n\nDry run. Re-run with --execute to apply.')
  } else {
    for (const sql of SQL) {
      await pool.query(sql)
      console.log('ok:', sql.split('\n')[0].slice(0, 90))
    }
  }
  await pool.end()
}
