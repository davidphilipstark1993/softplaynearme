'use client'

import { useState } from 'react'

/**
 * Reads a Search Console "Queries.csv" or "Pages.csv" export in the browser (nothing is uploaded or
 * stored) and lists the opportunities worth acting on: positions 4–20 with real impressions, and
 * high-impression rows with a low click-through rate.
 */
interface Row { key: string; clicks: number; impressions: number; ctr: number; position: number }

function parseCsv(text: string): Row[] {
  const lines = text.trim().split(/\r?\n/)
  const rows: Row[] = []
  for (const line of lines.slice(1)) {
    // The first column (query or URL) can contain commas inside quotes.
    const m = line.match(/^("(?:[^"]|"")*"|[^,]*),(\d+),(\d+),([\d.]+)%,([\d.]+)$/)
    if (!m) continue
    rows.push({
      key: m[1].replace(/^"|"$/g, '').replace(/""/g, '"'),
      clicks: Number(m[2]),
      impressions: Number(m[3]),
      ctr: Number(m[4]),
      position: Number(m[5]),
    })
  }
  return rows
}

export function GscCsvAnalyzer() {
  const [rows, setRows] = useState<Row[] | null>(null)
  const [minImpr, setMinImpr] = useState(30)

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]
    if (!f) return
    setRows(parseCsv(await f.text()))
  }

  const striking = (rows ?? []).filter((r) => r.position >= 4 && r.position <= 20 && r.impressions >= minImpr).sort((a, b) => b.impressions - a.impressions).slice(0, 50)
  const lowCtr = (rows ?? []).filter((r) => r.impressions >= minImpr * 3 && r.ctr < 1 && r.position < 10).sort((a, b) => b.impressions - a.impressions).slice(0, 30)

  const table = (list: Row[]) => (
    <table className="mt-2 w-full text-left text-xs">
      <thead><tr className="text-slate-500"><th className="py-1">Query / page</th><th>Impr.</th><th>Clicks</th><th>CTR</th><th>Pos.</th></tr></thead>
      <tbody>
        {list.map((r) => (
          <tr key={r.key} className="border-t border-slate-100"><td className="py-1 pr-2 break-all">{r.key}</td><td>{r.impressions}</td><td>{r.clicks}</td><td>{r.ctr}%</td><td>{r.position.toFixed(1)}</td></tr>
        ))}
      </tbody>
    </table>
  )

  return (
    <div>
      <div className="flex flex-wrap items-center gap-4">
        <input type="file" accept=".csv,text/csv" onChange={onFile} aria-label="Search Console CSV export" className="text-sm" />
        <label className="text-sm text-slate-600">
          Min. impressions{' '}
          <input type="number" min={1} value={minImpr} onChange={(e) => setMinImpr(Number(e.target.value) || 1)} className="w-20 rounded border border-slate-300 px-2 py-1" />
        </label>
      </div>
      {rows && (
        <div className="mt-4 grid gap-6 lg:grid-cols-2">
          <div>
            <h3 className="font-semibold">Striking distance (position 4–20): {striking.length}</h3>
            {table(striking)}
          </div>
          <div>
            <h3 className="font-semibold">Top-10 position, CTR under 1%: {lowCtr.length}</h3>
            {table(lowCtr)}
          </div>
        </div>
      )}
      {rows && rows.length === 0 && <p className="mt-3 text-sm text-red-600">No rows recognised. Use the Queries.csv or Pages.csv file from a Search Console Performance export.</p>}
    </div>
  )
}
