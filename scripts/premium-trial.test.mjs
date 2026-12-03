// First-month-free eligibility and anti-repeat checks (lib/premiumTrial.ts), and visit sources (lib/visitSource.ts).
import test from 'node:test'
import assert from 'node:assert/strict'
import { registerTsResolver } from './ts-resolve-hook.mjs'

const canStripTypes = process.features.typescript !== false && Number(process.versions.node.split('.')[0]) >= 22
registerTsResolver()
const skip = canStripTypes ? false : 'needs Node >= 22.18 (built-in TypeScript type stripping)'

/** Minimal stand-in for pg: answers by matching the SQL text. */
function fakeDb({ venue = null, trials = [], paidClaimEmails = [] } = {}) {
  return {
    async query(sql, params) {
      if (/FROM venues WHERE id/.test(sql)) return { rows: venue ? [venue] : [], rowCount: venue ? 1 : 0 }
      if (/FROM premium_trials WHERE venue_id/.test(sql)) {
        const r = trials.filter((t) => t.venue_id === params[0]); return { rows: r, rowCount: r.length }
      }
      if (/FROM premium_trials WHERE email/.test(sql)) {
        const r = trials.filter((t) => t.email === params[0]); return { rows: r, rowCount: r.length }
      }
      if (/FROM venue_claims WHERE lower\(email\)/.test(sql)) {
        const r = paidClaimEmails.includes(params[0]) ? [{}] : []; return { rows: r, rowCount: r.length }
      }
      if (/FROM premium_trials WHERE postcode_norm/.test(sql)) {
        const r = trials.filter((t) => t.postcode_norm === params[0]); return { rows: r, rowCount: r.length }
      }
      if (/WHERE payment_fingerprint/.test(sql)) {
        const r = trials.filter((t) => t.payment_fingerprint === params[0] && t.stripe_subscription_id !== params[1]); return { rows: r, rowCount: r.length }
      }
      throw new Error('unexpected SQL: ' + sql)
    },
  }
}

const prior = (o) => ({ venue_id: 10, email: 'owner@a.com', postcode_norm: 'HU12AB', venue_name: 'Jungle Jims', venue_name_norm: 'jungle jims', payment_fingerprint: 'fp1', stripe_subscription_id: 'sub_old', ...o })

test('normalisers', { skip }, async () => {
  const t = await import('../lib/premiumTrial.ts')
  assert.equal(t.postcodeFromText('Unit 4, Mill Rd, Hull HU1 2AB'), 'HU12AB')
  assert.equal(t.postcodeFromText('no postcode here'), '')
  assert.equal(t.normPostcode(' hu1 2ab '), 'HU12AB')
  assert.equal(t.normVenueName("Jungle Jim's Soft Play Centre Ltd"), 'jungle jim s')
  assert.ok(t.namesMatch(t.normVenueName('Jungle Jims Play Centre'), t.normVenueName('Jungle Jims Soft Play')))
  assert.ok(t.namesMatch(t.normVenueName('The Jungle Barn'), t.normVenueName('Jungle Barn Kids')))
  assert.ok(!t.namesMatch(t.normVenueName('Monkey Business'), t.normVenueName('Jungle Barn')))
})

test('a brand-new venue and owner gets the free month', { skip }, async () => {
  const { checkTrialEligibilityDb } = await import('../lib/premiumTrial.ts')
  const r = await checkTrialEligibilityDb(fakeDb({ venue: { plan_started_at: null, stripe_subscription_id: null }, trials: [prior()] }), {
    email: 'new@b.com', venueId: 99, venueName: 'Monkey Business', postcode: 'LS1 1AA',
  })
  assert.deepEqual(r, { eligible: true, reason: null })
})

test('cancel-and-resubscribe is refused, by every route back in', { skip }, async () => {
  const { checkTrialEligibilityDb } = await import('../lib/premiumTrial.ts')
  const fresh = { plan_started_at: null, stripe_subscription_id: null }
  const check = (db, input) => checkTrialEligibilityDb(db, { email: 'x@y.com', venueId: 99, venueName: 'Other', postcode: 'LS1 1AA', ...input })
  // venue already had Premium (even without a trial, e.g. a pre-launch subscriber)
  assert.equal((await check(fakeDb({ venue: { plan_started_at: new Date(), stripe_subscription_id: null } }), {})).eligible, false)
  // same venue, new email
  assert.equal((await check(fakeDb({ venue: fresh, trials: [prior({ venue_id: 99 })] }), {})).eligible, false)
  // same email, different venue
  assert.equal((await check(fakeDb({ venue: fresh, trials: [prior()] }), { email: 'OWNER@a.com ' })).eligible, false)
  // email that subscribed before
  assert.equal((await check(fakeDb({ venue: fresh, paidClaimEmails: ['x@y.com'] }), {})).eligible, false)
  // same premises re-listed under a new name and email
  assert.equal((await check(fakeDb({ trials: [prior()] }), { venueId: null, venueName: 'Jungle Jims Play Barn', postcode: 'hu1 2ab' })).eligible, false)
  // a different business at the same postcode is fine
  assert.equal((await check(fakeDb({ trials: [prior()] }), { venueId: null, venueName: 'Monkey Business', postcode: 'HU1 2AB' })).eligible, true)
})

test('bank account check: same premises ends the trial, another site is only flagged', { skip }, async () => {
  const { fingerprintVerdict } = await import('../lib/premiumTrial.ts')
  const db = fakeDb({ trials: [prior()] })
  const base = { fingerprint: 'fp1', subscriptionId: 'sub_new', venueId: null, postcode: 'HU1 2AB', venueName: 'Jungle Jims Fun House' }
  assert.equal((await fingerprintVerdict(db, base)).action, 'end_trial')
  assert.equal((await fingerprintVerdict(db, { ...base, venueId: 10, postcode: null, venueName: 'x' })).action, 'end_trial')
  const chain = await fingerprintVerdict(db, { ...base, postcode: 'LS1 1AA', venueName: 'Jungle Jims Leeds', venueId: 55 })
  assert.equal(chain.action, 'allow')
  assert.match(chain.flag, /also used for: Jungle Jims/)
  assert.deepEqual(await fingerprintVerdict(db, { ...base, fingerprint: 'fp2' }), { action: 'allow', flag: null })
  assert.deepEqual(await fingerprintVerdict(db, { ...base, fingerprint: null }), { action: 'allow', flag: null })
})

test('visit source from the referrer', { skip }, async () => {
  const { classifyReferrer } = await import('../lib/visitSource.ts')
  const host = 'www.softplaynearme.co.uk'
  assert.equal(classifyReferrer('', host), 'direct')
  assert.equal(classifyReferrer('https://www.softplaynearme.co.uk/soft-play/hull', host), 'site')
  assert.equal(classifyReferrer('https://softplaynearme.co.uk/', host), 'site')
  assert.equal(classifyReferrer('https://www.google.co.uk/', host), 'search')
  assert.equal(classifyReferrer('https://www.bing.com/search?q=x', host), 'search')
  assert.equal(classifyReferrer('https://l.facebook.com/', host), 'social')
  assert.equal(classifyReferrer('https://example.org/page', host), 'other')
  assert.equal(classifyReferrer('not a url', host), 'other')
})
