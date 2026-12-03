'use client'

import { useEffect } from 'react'
import { classifyReferrer } from '@/lib/visitSource'

/**
 * Records one real visit to a venue page: runs in the visitor's browser, so ISR rebuilds
 * and most crawlers (which never run JS) are not counted, unlike the server-side 'view'
 * rows. Counted once per venue per browser tab session. `source` says where the visitor
 * came from, so /admin/subscribers can show how many visits Soft Play Near Me itself
 * sent a Premium venue (featured placement in city lists) vs search engines.
 */
export function VisitBeacon({ venueId }: { venueId: number }) {
  useEffect(() => {
    if (!venueId || (navigator as Navigator & { webdriver?: boolean }).webdriver) return
    const key = `spnm_visit_${venueId}`
    try {
      if (sessionStorage.getItem(key)) return
      sessionStorage.setItem(key, '1')
    } catch {
      // storage blocked: still count it
    }
    const body = JSON.stringify({ eventType: 'page_view', source: classifyReferrer(document.referrer, location.hostname) })
    try {
      if (navigator.sendBeacon?.(`/api/venues/${venueId}/track`, new Blob([body], { type: 'application/json' }))) return
    } catch {
      // fall through to fetch
    }
    fetch(`/api/venues/${venueId}/track`, { method: 'POST', body, keepalive: true, headers: { 'Content-Type': 'application/json' } }).catch(() => {})
  }, [venueId])
  return null
}
