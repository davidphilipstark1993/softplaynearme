'use client'

import { useMemo, useState } from 'react'

interface Props {
  /** UK-wide typical figures (lib/typicalCosts.ts), used only as starting values and labelled as such. */
  typicalPerChild: number
  typicalHireLow: number
  typicalHireHigh: number
  researched: string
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

export function PartyCostCalculator({ typicalPerChild, typicalHireLow, typicalHireHigh, researched }: Props) {
  const [guests, setGuests] = useState('12')
  const [perChild, setPerChild] = useState(typicalPerChild.toFixed(2))
  const [minChildren, setMinChildren] = useState('10')
  const [hireFee, setHireFee] = useState(String(Math.round((typicalHireLow + typicalHireHigh) / 2)))
  const [hireIncluded, setHireIncluded] = useState('20')
  const [hireExtra, setHireExtra] = useState('0')
  const [adults, setAdults] = useState('0')
  const [adultFood, setAdultFood] = useState('0')
  const [cake, setCake] = useState('0')
  const [bags, setBags] = useState('0')

  const r = useMemo(() => {
    const n = num(guests)
    const extras = num(adults) * num(adultFood) + num(cake) + n * num(bags)
    const charged = Math.max(n, num(minChildren))
    const shared = charged * num(perChild) + extras
    const overHire = Math.max(0, n - num(hireIncluded))
    const exclusive = num(hireFee) + overHire * num(hireExtra) + extras
    return {
      n,
      charged,
      shared,
      exclusive,
      sharedPer: n > 0 ? shared / n : 0,
      exclusivePer: n > 0 ? exclusive / n : 0,
    }
  }, [guests, perChild, minChildren, hireFee, hireIncluded, hireExtra, adults, adultFood, cake, bags])

  const cheaper = r.n > 0 && Math.abs(r.shared - r.exclusive) >= 0.01 ? (r.shared < r.exclusive ? 'a party package' : 'exclusive hire') : null

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <Field id="guests" label="Children coming (including the birthday child)" value={guests} onChange={setGuests} step="1" />

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <fieldset className="rounded-lg border border-slate-200 p-4">
          <legend className="px-1 font-semibold text-slate-900">Party package (price per child)</legend>
          <div className="mt-2 grid grid-cols-2 gap-4">
            <Field id="perChild" label="Price per child (£)" value={perChild} onChange={setPerChild} hint={`Starts at ${money(typicalPerChild)}, mid-point of the UK guide (${researched}).`} />
            <Field id="minChildren" label="Minimum children charged" value={minChildren} onChange={setMinChildren} step="1" hint="Many venues charge for at least 8–10." />
          </div>
        </fieldset>
        <fieldset className="rounded-lg border border-slate-200 p-4">
          <legend className="px-1 font-semibold text-slate-900">Exclusive hire (flat fee)</legend>
          <div className="mt-2 grid grid-cols-2 gap-4">
            <Field id="hireFee" label="Hire fee (£)" value={hireFee} onChange={setHireFee} hint={`UK guide: £${typicalHireLow}–£${typicalHireHigh} (${researched}).`} />
            <Field id="hireIncluded" label="Children included" value={hireIncluded} onChange={setHireIncluded} step="1" />
            <Field id="hireExtra" label="Each extra child (£)" value={hireExtra} onChange={setHireExtra} />
          </div>
        </fieldset>
      </div>

      <fieldset className="mt-6 rounded-lg border border-slate-200 p-4">
        <legend className="px-1 font-semibold text-slate-900">Extras (apply to both)</legend>
        <div className="mt-2 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Field id="adults" label="Adults eating" value={adults} onChange={setAdults} step="1" />
          <Field id="adultFood" label="Adult food each (£)" value={adultFood} onChange={setAdultFood} />
          <Field id="cake" label="Cake (£)" value={cake} onChange={setCake} />
          <Field id="bags" label="Party bag each (£)" value={bags} onChange={setBags} />
        </div>
      </fieldset>

      <div className="mt-6 grid gap-3 sm:grid-cols-2" aria-live="polite">
        <div className="rounded-lg bg-slate-50 p-4">
          <p className="text-sm text-slate-600">Party package</p>
          <p className="text-2xl font-bold text-slate-900">{money(r.shared)}</p>
          <p className="text-sm text-slate-600">
            {money(r.sharedPer)} per child{r.charged > r.n ? ` (charged for ${r.charged}, the minimum)` : ''}
          </p>
        </div>
        <div className="rounded-lg bg-slate-50 p-4">
          <p className="text-sm text-slate-600">Exclusive hire</p>
          <p className="text-2xl font-bold text-slate-900">{money(r.exclusive)}</p>
          <p className="text-sm text-slate-600">{money(r.exclusivePer)} per child</p>
        </div>
      </div>
      {cheaper && (
        <p className="mt-3 text-sm font-medium text-slate-800">
          For {r.n} children, {cheaper} works out cheaper by {money(Math.abs(r.shared - r.exclusive))} at these prices.
        </p>
      )}
      <p className="mt-5 text-xs text-slate-500">
        This is an estimate from the figures you enter. The starting values are a UK-wide guide, not any venue’s price. Ask the venue for its package details, deposit and cancellation terms before booking.
      </p>
    </div>
  )
}
