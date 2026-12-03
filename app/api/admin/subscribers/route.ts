import { NextRequest, NextResponse } from 'next/server'
import { getPool } from '@/lib/pool'
import { verifyAdminSessionToken } from '@/lib/adminAuth'

export const dynamic = 'force-dynamic'

const MONTHLY = 24.99
const ANNUAL = 249

/**
 * Everything for /admin/subscribers: every venue that is or has been on a paid plan or a
 * free month, its owner, Stripe state, and the visits its page got.
 *
 * Visits are 'page_view' events (real browser visits, components/venue/VisitBeacon.tsx),
 * counted from the day the plan started. 'source' = where the visitor came from; 'site'
 * means another Soft Play Near Me page, which is what featured placement drives.
 */
export async function GET(req: NextRequest) {
  if (!verifyAdminSessionToken(req.cookies.get('admin_session')?.value)) {
    return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })
  }
  try {
    const pool = getPool()
    const [subs, pending, awaiting, tracking] = await Promise.all([
      pool.query(`
        SELECT v.id, v.name, v.city_slug, v.slug, v.is_active, v.plan, v.plan_status, v.billing_interval,
               v.plan_started_at, v.plan_renews_at, v.trial_ends_at, v.stripe_customer_id, v.stripe_subscription_id,
               c.name AS owner_name, c.email AS owner_email,
               t.started_at AS trial_started_at, t.ended_early AS trial_ended_early, t.flag AS trial_flag,
               s.visits, s.visits_30, s.visits_prev_30, s.from_site, s.from_search, s.from_social, s.from_direct, s.from_other,
               s.clicks, s.first_visit_at,
               (SELECT COUNT(*)::int FROM venue_enquiries e WHERE e.venue_id = v.id AND e.created_at >= v.plan_started_at) AS enquiries
          FROM venues v
          LEFT JOIN LATERAL (
            SELECT name, email FROM venue_claims
             WHERE city_slug = v.city_slug AND venue_slug = v.slug
             ORDER BY (stripe_subscription_id IS NOT NULL) DESC, created_at DESC LIMIT 1
          ) c ON true
          LEFT JOIN LATERAL (
            SELECT started_at, ended_early, flag FROM premium_trials WHERE venue_id = v.id ORDER BY started_at DESC LIMIT 1
          ) t ON true
          LEFT JOIN LATERAL (
            SELECT
              COUNT(*) FILTER (WHERE event_type = 'page_view')::int AS visits,
              COUNT(*) FILTER (WHERE event_type = 'page_view' AND created_at >= NOW() - INTERVAL '30 days')::int AS visits_30,
              COUNT(*) FILTER (WHERE event_type = 'page_view' AND created_at >= NOW() - INTERVAL '60 days' AND created_at < NOW() - INTERVAL '30 days')::int AS visits_prev_30,
              COUNT(*) FILTER (WHERE event_type = 'page_view' AND source = 'site')::int AS from_site,
              COUNT(*) FILTER (WHERE event_type = 'page_view' AND source = 'search')::int AS from_search,
              COUNT(*) FILTER (WHERE event_type = 'page_view' AND source = 'social')::int AS from_social,
              COUNT(*) FILTER (WHERE event_type = 'page_view' AND source = 'direct')::int AS from_direct,
              COUNT(*) FILTER (WHERE event_type = 'page_view' AND source = 'other')::int AS from_other,
              COUNT(*) FILTER (WHERE event_type LIKE 'click_%')::int AS clicks,
              MIN(created_at) FILTER (WHERE event_type = 'page_view') AS first_visit_at
            FROM venue_page_events
            WHERE venue_id = v.id AND created_at >= COALESCE(v.plan_started_at, NOW())
          ) s ON true
         WHERE v.plan IN ('premium', 'bespoke')
            OR v.stripe_subscription_id IS NOT NULL
            OR EXISTS (SELECT 1 FROM premium_trials pt WHERE pt.venue_id = v.id)
         ORDER BY CASE v.plan_status WHEN 'trialing' THEN 0 WHEN 'active' THEN 1 WHEN 'past_due' THEN 2 ELSE 3 END,
                  v.plan_started_at DESC NULLS LAST`),
      // Started Premium sign-up on Stripe but never finished it (last 90 days).
      pool.query(`
        SELECT id, name, email, venue_name, city_slug, venue_slug, created_at, trial_offered, trial_refused_reason
          FROM venue_claims
         WHERE plan_interest = 'premium' AND stripe_checkout_session_id IS NOT NULL
           AND stripe_subscription_id IS NULL AND created_at >= NOW() - INTERVAL '90 days'
         ORDER BY created_at DESC`),
      // Paid (or in a free month) for a brand-new listing the admin hasn't approved yet.
      pool.query(`
        SELECT id, name, email, venue_name, created_at, subscription_status, trial_ends_at
          FROM venue_claims
         WHERE stripe_subscription_id IS NOT NULL AND (city_slug IS NULL OR venue_slug IS NULL)
           AND COALESCE(status, 'pending') NOT IN ('rejected')
         ORDER BY created_at DESC`),
      pool.query(`SELECT MIN(created_at) AS since FROM venue_page_events WHERE event_type = 'page_view'`),
    ])

    const rows = subs.rows
    const live = rows.filter((r) => r.plan_status === 'active' || r.plan_status === 'trialing')
    const paying = rows.filter((r) => r.plan_status === 'active' && r.plan === 'premium')
    const mrr = paying.reduce((sum, r) => sum + (r.billing_interval === 'year' ? ANNUAL / 12 : MONTHLY), 0)
    const weekAhead = Date.now() + 7 * 864e5
    return NextResponse.json({
      summary: {
        live: live.length,
        trialing: rows.filter((r) => r.plan_status === 'trialing').length,
        paying: rows.filter((r) => r.plan_status === 'active').length,
        pastDue: rows.filter((r) => r.plan_status === 'past_due').length,
        cancelled: rows.filter((r) => r.plan_status === 'cancelled' || r.plan_status === 'inactive').length,
        trialsEndingThisWeek: rows.filter((r) => r.plan_status === 'trialing' && r.trial_ends_at && new Date(r.trial_ends_at).getTime() <= weekAhead).length,
        monthlyRevenue: Math.round(mrr * 100) / 100,
        flagged: rows.filter((r) => r.trial_flag).length,
        trackingSince: tracking.rows[0]?.since ?? null,
      },
      subscribers: rows,
      pendingCheckout: pending.rows,
      awaitingApproval: awaiting.rows,
    })
  } catch (err) {
    console.error('[admin/subscribers]', err)
    return NextResponse.json({ error: 'Could not load (has phase20-01 been run?)' }, { status: 500 })
  }
}
