'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export function AdminSeoLogin() {
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  async function login(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret: password }),
    })
    if (res.ok) router.refresh()
    else setError('Incorrect password')
  }
  return (
    <form onSubmit={login} className="mx-auto mt-24 max-w-sm space-y-3 rounded-lg border border-slate-200 bg-white p-6">
      <h1 className="text-lg font-semibold">Admin: SEO dashboard</h1>
      <label htmlFor="pw" className="block text-sm text-slate-700">Password</label>
      <input id="pw" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded border border-slate-300 px-3 py-2" />
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button type="submit" className="w-full rounded bg-purple-600 px-3 py-2 font-semibold text-white">Sign in</button>
    </form>
  )
}
