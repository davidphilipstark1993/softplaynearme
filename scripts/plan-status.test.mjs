// Stripe subscription status → plan_status (webhook sync, lib/plans.ts).
import test from 'node:test'
import assert from 'node:assert/strict'
import { registerTsResolver } from './ts-resolve-hook.mjs'

const canStripTypes = process.features.typescript !== false && Number(process.versions.node.split('.')[0]) >= 22
registerTsResolver()
const skip = canStripTypes ? false : 'needs Node >= 22.18 (built-in TypeScript type stripping)'

test('only active and trialing subscriptions keep Premium on', { skip }, async () => {
  const { planStatusFor, isPaidActive } = await import('../lib/plans.ts')
  const on = (status, deleted = false) => isPaidActive({ plan: 'premium', plan_status: planStatusFor(status, deleted) })
  assert.ok(on('active'))
  assert.ok(on('trialing'))
  for (const s of ['past_due', 'unpaid', 'incomplete', 'paused', 'canceled', 'incomplete_expired']) assert.ok(!on(s), s)
  assert.ok(!on('active', true), 'a deleted subscription is cancelled whatever its last status')
  assert.equal(planStatusFor('past_due', false), 'past_due')
  assert.equal(planStatusFor('canceled', false), 'cancelled')
})
