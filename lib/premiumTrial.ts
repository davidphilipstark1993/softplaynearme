/**
 * "First month free" for Premium (monthly plan only) and the checks that stop a venue
 * from cancelling and taking a second free month.
 *
 * One free month per venue, ever. A trial is refused when any of these has had Premium
 * or a trial before:
 *   1. the venue itself (by venue id, or a past Stripe subscription on the venue row);
 *   2. the email address (our own trial log, past completed sign-ups, and Stripe's
 *      customer list for that email);
 *   3. the same premises under another name or listing (same postcode with a matching
 *      name in the trial log).
 * After sign-up the webhook adds a fourth check: the bank account's Bacs fingerprint.
 * If that account already had a trial for the same premises, the free month ends at once
 * and normal billing starts (the terms say so). Same account on a different venue (a
 * chain with several sites) is allowed but flagged for review in /admin/subscribers.
 *
 * Schema lives in scripts/migrations/phase20-01-premium-trials.mjs.
 */
import type { PoolClient } from 'pg'
import type Stripe from 'stripe'

export const TRIAL_DAYS = 30

type Queryable = Pick<PoolClient, 'query'>

export const normEmail = (e: string | null | undefined) => (e || '').trim().toLowerCase()

export function normPostcode(p: string | null | undefined): string {
  return (p || '').replace(/\s+/g, '').toUpperCase()
}

/** UK postcode pulled from free-text address, if there is one. */
export function postcodeFromText(text: string | null | undefined): string {
  const m = (text || '').toUpperCase().match(/\b([A-Z]{1,2}\d[A-Z\d]?)\s*(\d[A-Z]{2})\b/)
  return m ? m[1] + m[2] : ''
}

const STOP = new Set(['the', 'and', 'soft', 'play', 'centre', 'center', 'cafe', 'café', 'ltd', 'limited', 'kids', 'childrens', "children's", 'indoor', 'area', 'world', 'zone', 'gym'])

/** Lower-case name with filler words removed, for "same premises, new name" matching. */
export function normVenueName(name: string | null | undefined): string {
  return (name || '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9 ]+/g, ' ')
    .split(/\s+/)
    .filter((w) => w && !STOP.has(w))
    .join(' ')
}

/** Two normalised names refer to the same business if either contains the other or they share a distinctive word. */
export function namesMatch(a: string, b: string): boolean {
  if (!a || !b) return false
  if (a === b || a.includes(b) || b.includes(a)) return true
  const wa = new Set(a.split(' ').filter((w) => w.length >= 4))
  return b.split(' ').some((w) => w.length >= 4 && wa.has(w))
}

export interface TrialCheckInput {
  email: string
  venueId?: number | null
  venueName?: string | null
  postcode?: string | null
}

export interface TrialCheckResult {
  eligible: boolean
  reason: string | null
}

/** Database side of the eligibility rules (1–3 above, minus Stripe). */
export async function checkTrialEligibilityDb(db: Queryable, input: TrialCheckInput): Promise<TrialCheckResult> {
  const email = normEmail(input.email)
  const postcode = normPostcode(input.postcode)
  const name = normVenueName(input.venueName)

  if (input.venueId) {
    const v = await db.query(
      `SELECT plan_started_at, stripe_subscription_id FROM venues WHERE id = $1`,
      [input.venueId],
    )
    const row = v.rows[0]
    if (row && (row.plan_started_at || row.stripe_subscription_id)) {
      return { eligible: false, reason: 'venue has had Premium before' }
    }
    const t = await db.query(`SELECT 1 FROM premium_trials WHERE venue_id = $1 LIMIT 1`, [input.venueId])
    if (t.rowCount) return { eligible: false, reason: 'venue has had a free month before' }
  }

  if (email) {
    const t = await db.query(`SELECT 1 FROM premium_trials WHERE email = $1 LIMIT 1`, [email])
    if (t.rowCount) return { eligible: false, reason: 'email has had a free month before' }
    const c = await db.query(
      `SELECT 1 FROM venue_claims WHERE lower(email) = $1 AND stripe_subscription_id IS NOT NULL LIMIT 1`,
      [email],
    )
    if (c.rowCount) return { eligible: false, reason: 'email has subscribed before' }
  }

  if (postcode) {
    const t = await db.query(`SELECT venue_name_norm FROM premium_trials WHERE postcode_norm = $1`, [postcode])
    if (t.rows.some((r) => namesMatch(name, r.venue_name_norm || '') || !name || !r.venue_name_norm)) {
      return { eligible: false, reason: 'these premises have had a free month before' }
    }
  }

  return { eligible: true, reason: null }
}

/** Stripe side: has this email ever had a subscription on our Stripe account? Fails open (logged). */
export async function stripeEmailHasSubscribed(stripe: Stripe, email: string): Promise<boolean> {
  const e = normEmail(email)
  if (!e) return false
  try {
    const customers = await stripe.customers.list({ email: e, limit: 20 })
    for (const c of customers.data) {
      const subs = await stripe.subscriptions.list({ customer: c.id, status: 'all', limit: 1 })
      if (subs.data.length) return true
    }
    return false
  } catch (err) {
    console.error('[premiumTrial] Stripe email check failed, relying on database checks:', err)
    return false
  }
}

export async function checkTrialEligibility(
  db: Queryable,
  stripe: Stripe | null,
  input: TrialCheckInput,
): Promise<TrialCheckResult> {
  const dbResult = await checkTrialEligibilityDb(db, input)
  if (!dbResult.eligible) return dbResult
  if (stripe && (await stripeEmailHasSubscribed(stripe, input.email))) {
    return { eligible: false, reason: 'email has a previous Stripe subscription' }
  }
  return dbResult
}

/** Venue lookup used by both checkout routes. */
export async function findVenue(db: Queryable, citySlug?: string | null, venueSlug?: string | null) {
  if (!citySlug || !venueSlug) return null
  const r = await db.query(
    `SELECT id, name, postcode, plan, plan_status FROM venues WHERE city_slug = $1 AND slug = $2 LIMIT 1`,
    [citySlug, venueSlug],
  )
  return r.rows[0] ?? null
}

export interface RecordTrialInput {
  venueId: number | null
  claimId: number
  email: string
  venueName: string
  postcode: string | null
  citySlug: string | null
  venueSlug: string | null
  stripeCustomerId: string | null
  stripeSubscriptionId: string
  paymentFingerprint: string | null
  trialEndsAt: Date | null
}

export type FingerprintVerdict =
  | { action: 'allow'; flag: null }
  | { action: 'allow'; flag: string }
  | { action: 'end_trial'; flag: string }

/**
 * The bank-account check, run when a trial subscription is created. Same account and same
 * premises as an earlier trial: end the trial now. Same account on a different venue: allow,
 * but flag (multi-site operators legitimately share one account).
 */
export async function fingerprintVerdict(
  db: Queryable,
  input: { fingerprint: string | null; venueId: number | null; postcode: string | null; venueName: string; subscriptionId: string },
): Promise<FingerprintVerdict> {
  if (!input.fingerprint) return { action: 'allow', flag: null }
  const r = await db.query(
    `SELECT venue_id, postcode_norm, venue_name_norm, venue_name FROM premium_trials
      WHERE payment_fingerprint = $1 AND stripe_subscription_id <> $2`,
    [input.fingerprint, input.subscriptionId],
  )
  if (!r.rowCount) return { action: 'allow', flag: null }
  const postcode = normPostcode(input.postcode)
  const name = normVenueName(input.venueName)
  const samePremises = r.rows.find(
    (p) =>
      (input.venueId && p.venue_id === input.venueId) ||
      (postcode && p.postcode_norm === postcode && namesMatch(name, p.venue_name_norm || '')),
  )
  if (samePremises) {
    return { action: 'end_trial', flag: `bank account already had a free month for ${samePremises.venue_name}; trial ended at sign-up` }
  }
  return { action: 'allow', flag: `bank account also used for: ${r.rows.map((p) => p.venue_name).join(', ')}` }
}

export async function recordTrial(db: Queryable, t: RecordTrialInput, flag: string | null, endedEarly: boolean) {
  await db.query(
    `INSERT INTO premium_trials
       (venue_id, claim_id, email, venue_name, venue_name_norm, postcode_norm, city_slug, venue_slug,
        stripe_customer_id, stripe_subscription_id, payment_fingerprint, trial_ends_at, ended_early, flag)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)
     ON CONFLICT (stripe_subscription_id) DO NOTHING`,
    [
      t.venueId, t.claimId, normEmail(t.email), t.venueName, normVenueName(t.venueName), normPostcode(t.postcode) || null,
      t.citySlug, t.venueSlug, t.stripeCustomerId, t.stripeSubscriptionId, t.paymentFingerprint,
      endedEarly ? null : t.trialEndsAt, endedEarly, flag,
    ],
  )
}
