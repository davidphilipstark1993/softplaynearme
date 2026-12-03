import { NextRequest, NextResponse } from 'next/server'
import { getPool } from '@/lib/pool'
import { verifyAdminSessionToken } from '@/lib/adminAuth'

export const dynamic = 'force-dynamic'

const authed = (req: NextRequest) => verifyAdminSessionToken(req.cookies.get('admin_session')?.value)

/**
 * Messages parents send through a venue page's "Message <venue>" form (venue_enquiries).
 * Premium venues get them by email automatically (notified = true); for everyone else they
 * only land here, for the admin to forward by hand. ?show=open|forwarded|all.
 */
export async function GET(req: NextRequest) {
  if (!authed(req)) return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })
  const show = req.nextUrl.searchParams.get('show') || 'open'
  const where =
    show === 'forwarded' ? 'WHERE e.forwarded_at IS NOT NULL'
    : show === 'all' ? ''
    : 'WHERE e.forwarded_at IS NULL AND NOT COALESCE(e.notified, false)'
  try {
    const pool = getPool()
    const [rows, counts] = await Promise.all([
      pool.query(`
        SELECT e.id, e.name, e.email, e.phone, e.message, e.created_at, COALESCE(e.notified, false) AS notified, e.forwarded_at,
               v.id AS venue_id, v.name AS venue_name, v.city_slug, v.slug, v.is_active,
               v.phone AS venue_phone, v.website AS venue_website, v.plan, v.plan_status,
               NULLIF(TRIM(COALESCE(v.lead_notification_email, '')), '') AS lead_email,
               NULLIF(TRIM(COALESCE(v.contact_email, '')), '') AS contact_email,
               NULLIF(TRIM(COALESCE(v.email, '')), '') AS venue_email,
               (SELECT c.email FROM venue_claims c WHERE c.city_slug = v.city_slug AND c.venue_slug = v.slug
                  AND c.status IN ('verified', 'approved') ORDER BY c.created_at DESC LIMIT 1) AS owner_email
          FROM venue_enquiries e
          LEFT JOIN venues v ON v.id = e.venue_id
          ${where}
         ORDER BY e.created_at DESC
         LIMIT 500`),
      pool.query(`
        SELECT COUNT(*) FILTER (WHERE forwarded_at IS NULL AND NOT COALESCE(notified, false))::int AS open,
               COUNT(*) FILTER (WHERE forwarded_at IS NOT NULL)::int AS forwarded,
               COUNT(*) FILTER (WHERE COALESCE(notified, false))::int AS auto_emailed,
               COUNT(*)::int AS total
          FROM venue_enquiries`),
    ])
    return NextResponse.json({ enquiries: rows.rows, counts: counts.rows[0] })
  } catch (err) {
    console.error('[admin/enquiries]', err)
    return NextResponse.json({ error: 'Could not load (has phase20-01 been run?)' }, { status: 500 })
  }
}

/** { id, forwarded: boolean } — mark a message as passed on to the venue, or undo it. */
export async function PATCH(req: NextRequest) {
  if (!authed(req)) return NextResponse.json({ error: 'Unauthorised' }, { status: 401 })
  const { id, forwarded } = await req.json().catch(() => ({}))
  if (!Number.isInteger(id)) return NextResponse.json({ error: 'Missing id' }, { status: 400 })
  try {
    const r = await getPool().query(
      `UPDATE venue_enquiries SET forwarded_at = ${forwarded ? 'NOW()' : 'NULL'} WHERE id = $1 RETURNING forwarded_at`,
      [id],
    )
    if (!r.rowCount) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json({ ok: true, forwarded_at: r.rows[0].forwarded_at })
  } catch (err) {
    console.error('[admin/enquiries] PATCH', err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
