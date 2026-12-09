'use client'

import React, { useState } from 'react'
import { Send, CheckCircle2 } from 'lucide-react'

// Qualifying form for /enterprise. It posts to the existing /api/contact route,
// which takes name, email, company, phone and message. The qualifying answers are
// written into the message so sales sees volume and team type first.

const VOLUMES = [
  'Under 100,000 emails a month',
  '100,000 to 500,000 emails a month',
  '500,000 to 1 million emails a month',
  '1 million to 5 million emails a month',
  'More than 5 million emails a month',
]

const TEAMS = [
  'Lead generation or cold email agency',
  'B2B data provider or lead database',
  'SaaS platform (signup checks or embedded verification)',
  'Sales or marketing team',
  'Other',
]

const input =
  'w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none transition-colors'
const label = 'block text-xs font-black text-slate-700 mb-1.5'

export default function EnterpriseContactForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    volume: '',
    team: '',
    verifier: '',
    tools: '',
    notes: '',
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }))

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('sending')
    const message = [
      'Enterprise quote request (giggal.ai/enterprise)',
      `Monthly volume: ${form.volume}`,
      `Team type: ${form.team}`,
      `Current verifier: ${form.verifier || 'not given'}`,
      `CRM or sending tool: ${form.tools || 'not given'}`,
      '',
      form.notes || 'No extra notes.',
    ].join('\n')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, company: form.company, message }),
      })
      setStatus(res.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="bg-white border-2 border-emerald-200 rounded-3xl p-8 card-vivid-shadow text-center space-y-3">
        <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
        <h3 className="text-xl font-black text-slate-900">Thanks, we have your request</h3>
        <p className="text-sm text-slate-600 font-semibold">
          We will reply by email with a plan for your volume. You can start testing now with 1,000 free credits.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="bg-white border-2 border-slate-200 rounded-3xl p-6 md:p-8 card-vivid-shadow space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="ent-name" className={label}>Name *</label>
          <input id="ent-name" required autoComplete="name" className={input} value={form.name} onChange={set('name')} />
        </div>
        <div>
          <label htmlFor="ent-email" className={label}>Work email *</label>
          <input id="ent-email" type="email" required autoComplete="email" className={input} value={form.email} onChange={set('email')} />
        </div>
      </div>
      <div>
        <label htmlFor="ent-company" className={label}>Company *</label>
        <input id="ent-company" required autoComplete="organization" className={input} value={form.company} onChange={set('company')} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="ent-volume" className={label}>Monthly volume *</label>
          <select id="ent-volume" required className={input} value={form.volume} onChange={set('volume')}>
            <option value="" disabled>Choose a range</option>
            {VOLUMES.map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="ent-team" className={label}>Your team *</label>
          <select id="ent-team" required className={input} value={form.team} onChange={set('team')}>
            <option value="" disabled>Choose one</option>
            {TEAMS.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="ent-verifier" className={label}>Current email verifier</label>
          <input id="ent-verifier" className={input} placeholder="For example, none or another tool" value={form.verifier} onChange={set('verifier')} />
        </div>
        <div>
          <label htmlFor="ent-tools" className={label}>CRM or sending tool</label>
          <input id="ent-tools" className={input} placeholder="For example, HubSpot or Salesforce" value={form.tools} onChange={set('tools')} />
        </div>
      </div>
      <div>
        <label htmlFor="ent-notes" className={label}>What do you need?</label>
        <textarea id="ent-notes" rows={4} className={input} placeholder="Higher API limits, more bulk files at once, a dedicated IP pool, yearly billing" value={form.notes} onChange={set('notes')} />
      </div>
      {status === 'error' && (
        <p className="text-sm font-bold text-rose-600">The form did not send. Please try again, or use the contact page.</p>
      )}
      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-black rounded-xl transition-all shadow"
      >
        <Send className="w-4 h-4" />
        {status === 'sending' ? 'Sending' : 'Request a quote'}
      </button>
    </form>
  )
}
