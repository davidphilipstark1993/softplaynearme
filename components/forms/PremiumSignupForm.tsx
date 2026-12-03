'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

interface PremiumSignupFormProps {
  prefilledVenue?: string
  citySlug?: string
  venueSlug?: string
  venueUrl?: string
}

export function PremiumSignupForm({
  prefilledVenue = '',
  citySlug = '',
  venueSlug = '',
  venueUrl = '',
}: PremiumSignupFormProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [interval, setInterval] = useState<'month' | 'year'>('month')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const fd = new FormData(e.currentTarget)
    const body = {
      name: fd.get('name'),
      email: fd.get('email'),
      venueName: fd.get('venueName'),
      venueAddress: fd.get('venueAddress'),
      venuePhone: fd.get('venuePhone'),
      venueWebsite: fd.get('venueWebsite'),
      citySlug: citySlug || null,
      venueSlug: venueSlug || null,
      venueUrl: venueUrl || null,
      interval,
    }

    try {
      const res = await fetch('/api/premium/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Submission failed')
      ;(window as unknown as { gtag?: (...args: unknown[]) => void }).gtag?.('event', 'upgrade_started', {
        plan: 'premium',
        interval,
      })
      // Full navigation, not client-side routing — Stripe Checkout is a
      // different origin, and that's where bank details actually get
      // entered. We never see or handle them ourselves.
      window.location.href = data.authorisationUrl
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again or email david@softplaynearme.co.uk'
      )
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Row 1: Name + Email */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Your name" required>
          <Input name="name" required placeholder="Jane Smith" maxLength={100} />
        </Field>
        <Field label="Your email" required>
          <Input name="email" type="email" required placeholder="you@yourvenue.co.uk" maxLength={150} />
        </Field>
      </div>

      {/* Billing interval */}
      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-700">Billing</label>
        <div className="inline-flex items-center rounded-lg border border-slate-200 p-0.5 text-sm">
          <button
            type="button"
            onClick={() => setInterval('month')}
            className={cn(
              'px-3 py-1.5 rounded-md font-medium transition-colors',
              interval === 'month' ? 'bg-purple-600 text-white' : 'text-slate-600'
            )}
          >
            Monthly — first month free
          </button>
          <button
            type="button"
            onClick={() => setInterval('year')}
            className={cn(
              'px-3 py-1.5 rounded-md font-medium transition-colors',
              interval === 'year' ? 'bg-purple-600 text-white' : 'text-slate-600'
            )}
          >
            Annual — £249/yr <span className="opacity-80">(save ~17%)</span>
          </button>
        </div>
      </div>

      {/* Venue name */}
      <Field label="Venue name" required>
        <Input
          name="venueName"
          required
          defaultValue={prefilledVenue}
          placeholder="e.g. Funtime Soft Play"
          maxLength={200}
        />
      </Field>

      {/* Address */}
      <Field label="Venue address" hint="Helps us match your claim to the right listing">
        <Input name="venueAddress" placeholder="123 High Street, Hull, HU1 1AA" maxLength={300} />
      </Field>

      {/* Row 3: Phone + Website */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Phone number">
          <Input name="venuePhone" type="tel" placeholder="01234 567890" maxLength={30} />
        </Field>
        <Field label="Website">
          <Input name="venueWebsite" type="url" placeholder="https://yourvenue.co.uk" maxLength={300} />
        </Field>
      </div>

      {error && (
        <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      <p className="text-xs text-slate-500">
        By continuing you agree to our{' '}
        <a href="/terms" className="underline hover:text-slate-700">terms of use</a>, including how billing and cancellation work.
      </p>

      <button
        type="submit"
        disabled={loading}
        className={cn(
          'w-full rounded-xl py-4 text-base font-semibold text-white transition-all',
          'bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600',
          'disabled:opacity-60 disabled:cursor-not-allowed',
          'shadow-md hover:shadow-lg'
        )}
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
            </svg>
            Taking you to secure Direct Debit set-up…
          </span>
        ) : (
          'Continue to Direct Debit Set-up →'
        )}
      </button>

      <p className="text-center text-xs text-slate-500">
        {interval === 'year'
          ? '£249/year, billed annually — cancel any time.'
          : 'First month free, then £24.99/month, rolling month-to-month — cancel any time, and if you cancel during the free month you pay nothing. One free month per venue; Stripe shows on the next page whether yours applies.'}{' '}
        You&apos;ll set up your Direct Debit securely on Stripe — we never see or store your bank details.
      </p>
    </form>
  )
}

function Field({
  label,
  required,
  hint,
  children,
}: {
  label: string
  required?: boolean
  hint?: string
  children: React.ReactNode
}) {
  return (
    // Wrapping the control in the <label> ties the two together for screen readers
    // and makes the label text a tap target, without having to thread ids through.
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-slate-700">
        {label}
        {required && <span className="ml-1 text-red-500" aria-hidden="true">*</span>}
        {hint && <span className="ml-1 font-normal text-slate-500">— {hint}</span>}
      </span>
      {children}
    </label>
  )
}
