'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'

export interface CalculatorVenue {
  key: string
  name: string
  href: string
  cityName: string
  note: string | null
  priceFrom: number
  priceTo: number | null
}

interface Props {
  venues: CalculatorVenue[]
  /** Median highest published child price across the checked venues: the starting value for child tickets. */
  defaultChildPrice: number
  sampleSize: number
}

const money = (n: number) => `£${n.toFixed(2)}`
const num = (s: string) => {
  const n = Number(s)
  return Number.isFinite(n) && n >= 0 ? n : 0
}

function Field({ id, label, value, onChange, step = '0.01', hint }: { id: string; label: string; value: string; onChange: (v: string) => void; step?: string; hint?: string }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">{label}</label>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        min="0"
        step={step}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200"
      />
      {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
    </div>
  )
}

export function FamilyCostCalculator({ venues, defaultChildPrice, sampleSize }: Props) {
  const [venueKey, setVenueKey] = useState('')
  const [babies, setBabies] = useState('0')
  const [babyPrice, setBabyPrice] = useState('0')
  const [children, setChildren] = useState('2')
  const [childPrice, setChildPrice] = useState(defaultChildPrice.toFixed(2))
  const [adults, setAdults] = useState('1')
  const [adultPrice, setAdultPrice] = useState('0')
  const [food, setFood] = useState('0')
  const [parking, setParking] = useState('0')
  const [visits, setVisits] = useState('2')
  const [pass, setPass] = useState('')

  const venue = venues.find((v) => v.key === venueKey)

  const r = useMemo(() => {
    const perVisit = num(babies) * num(babyPrice) + num(children) * num(childPrice) + num(adults) * num(adultPrice) + num(food) + num(parking)
    const perMonth = perVisit * num(visits)
    const perYear = perMonth * 12
    const passCost = num(pass)
    const admissionPerVisit = num(babies) * num(babyPrice) + num(children) * num(childPrice) + num(adults) * num(adultPrice)
    const breakEven = passCost > 0 && admissionPerVisit > 0 ? Math.ceil(passCost / admissionPerVisit) : null
    return { perVisit, perMonth, perYear, breakEven, passCost }
  }, [babies, babyPrice, children, childPrice, adults, adultPrice, food, parking, visits, pass])

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div>
        <label htmlFor="venue" className="block text-sm font-medium text-slate-700">Look up a centre’s published prices (optional)</label>
        <select
          id="venue"
          value={venueKey}
          onChange={(e) => setVenueKey(e.target.value)}
          className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900"
        >
          <option value="">— Choose from {venues.length} centres with checked prices —</option>
          {venues.map((v) => (
            <option key={v.key} value={v.key}>{v.name} ({v.cityName})</option>
          ))}
        </select>
        {venue && (
          <div className="mt-3 rounded-md bg-purple-50 p-3 text-sm text-slate-700">
            <p>
              <strong>{venue.name}</strong> publishes: {venue.note ?? `child prices from ${money(venue.priceFrom)}${venue.priceTo ? ` to ${money(venue.priceTo)}` : ''}.`}
            </p>
            <p className="mt-1">
              Copy the prices that apply to your visit into the boxes below.{' '}
              <Link href={venue.href} className="text-purple-700 underline">See the venue page</Link>
            </p>
          </div>
        )}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
        <Field id="children" label="Children (paying)" value={children} onChange={setChildren} step="1" />
        <Field id="childPrice" label="Price per child (£)" value={childPrice} onChange={setChildPrice} hint={`Starts at ${money(defaultChildPrice)}, the middle value of the top child price at ${sampleSize} UK centres (estimate).`} />
        <Field id="babies" label="Babies / under-1s" value={babies} onChange={setBabies} step="1" />
        <Field id="babyPrice" label="Price per baby (£)" value={babyPrice} onChange={setBabyPrice} hint="Often free or a few pounds. Check the centre’s prices." />
        <Field id="adults" label="Adults" value={adults} onChange={setAdults} step="1" />
        <Field id="adultPrice" label="Price per adult (£)" value={adultPrice} onChange={setAdultPrice} hint="Many centres let adults in free; some charge £1–£7." />
        <Field id="food" label="Food and drink per visit (£)" value={food} onChange={setFood} />
        <Field id="parking" label="Parking per visit (£)" value={parking} onChange={setParking} />
        <Field id="visits" label="Visits per month" value={visits} onChange={setVisits} step="1" />
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-3" aria-live="polite">
        <div className="rounded-lg bg-slate-50 p-4">
          <p className="text-sm text-slate-600">Per visit</p>
          <p className="text-2xl font-bold text-slate-900">{money(r.perVisit)}</p>
        </div>
        <div className="rounded-lg bg-slate-50 p-4">
          <p className="text-sm text-slate-600">Per month</p>
          <p className="text-2xl font-bold text-slate-900">{money(r.perMonth)}</p>
        </div>
        <div className="rounded-lg bg-slate-50 p-4">
          <p className="text-sm text-slate-600">Per year</p>
          <p className="text-2xl font-bold text-slate-900">{money(r.perYear)}</p>
        </div>
      </div>

      <div className="mt-6 border-t border-slate-200 pt-5">
        <h3 className="font-semibold text-slate-900">Is a membership or play pass worth it?</h3>
        <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field id="pass" label="Cost of the pass or membership (£)" value={pass} onChange={setPass} hint="Enter the total price for the same people, for the period it covers." />
          <div className="self-end rounded-lg bg-slate-50 p-4 text-sm text-slate-700">
            {r.breakEven != null
              ? `The pass pays for itself after ${r.breakEven} ${r.breakEven === 1 ? 'visit' : 'visits'} within its period, at the entry prices above (food and parking not included).`
              : 'Enter a pass price and your entry prices to see how many visits it takes to break even.'}
          </div>
        </div>
      </div>
      <p className="mt-5 text-xs text-slate-500">
        This is an estimate from the prices you enter. Centres change prices, and many charge more at weekends and in school holidays, so check the centre’s own website before you go.
      </p>
    </div>
  )
}
