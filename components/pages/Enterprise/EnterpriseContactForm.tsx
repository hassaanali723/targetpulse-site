'use client'

import React, { useState } from 'react'
import { Send, CheckCircle2 } from 'lucide-react'
import type { EnterpriseFormStrings } from '@/lib/i18n/pages/enterprise/types'
import { en } from '@/lib/i18n/pages/enterprise/en'

// Qualifying form for /enterprise and its translations. It posts to the existing
// /api/contact route, which takes name, email, company, phone and message. The
// qualifying answers are written into the message in English, so sales reads the
// same text whatever language the visitor used. Labels come from `t`.

const input =
  'w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none transition-colors'
const label = 'block text-xs font-black text-slate-700 mb-1.5'

export default function EnterpriseContactForm({ t, locale = 'en' }: { t: EnterpriseFormStrings; locale?: string }) {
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
      locale === 'en' ? 'Enterprise quote request (giggal.ai/enterprise)' : `Enterprise quote request (giggal.ai/enterprise, language: ${locale})`,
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
        <h3 className="text-xl font-black text-slate-900">{t.sentTitle}</h3>
        <p className="text-sm text-slate-600 font-semibold">
          {t.sentBody}
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="bg-white border-2 border-slate-200 rounded-3xl p-6 md:p-8 card-vivid-shadow space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="ent-name" className={label}>{t.name}</label>
          <input id="ent-name" required autoComplete="name" className={input} value={form.name} onChange={set('name')} />
        </div>
        <div>
          <label htmlFor="ent-email" className={label}>{t.email}</label>
          <input id="ent-email" type="email" required autoComplete="email" className={input} value={form.email} onChange={set('email')} />
        </div>
      </div>
      <div>
        <label htmlFor="ent-company" className={label}>{t.company}</label>
        <input id="ent-company" required autoComplete="organization" className={input} value={form.company} onChange={set('company')} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="ent-volume" className={label}>{t.volume}</label>
          <select id="ent-volume" required className={input} value={form.volume} onChange={set('volume')}>
            <option value="" disabled>{t.volumeChoose}</option>
            {en.form.volumes.map((v, i) => <option key={v} value={v}>{t.volumes[i]}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="ent-team" className={label}>{t.team}</label>
          <select id="ent-team" required className={input} value={form.team} onChange={set('team')}>
            <option value="" disabled>{t.teamChoose}</option>
            {en.form.teams.map((v, i) => <option key={v} value={v}>{t.teams[i]}</option>)}
          </select>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="ent-verifier" className={label}>{t.verifier}</label>
          <input id="ent-verifier" className={input} placeholder={t.verifierPlaceholder} value={form.verifier} onChange={set('verifier')} />
        </div>
        <div>
          <label htmlFor="ent-tools" className={label}>{t.tools}</label>
          <input id="ent-tools" className={input} placeholder={t.toolsPlaceholder} value={form.tools} onChange={set('tools')} />
        </div>
      </div>
      <div>
        <label htmlFor="ent-notes" className={label}>{t.notes}</label>
        <textarea id="ent-notes" rows={4} className={input} placeholder={t.notesPlaceholder} value={form.notes} onChange={set('notes')} />
      </div>
      {status === 'error' && (
        <p className="text-sm font-bold text-rose-600">{t.error}</p>
      )}
      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-black rounded-xl transition-all shadow"
      >
        <Send className="w-4 h-4" />
        {status === 'sending' ? t.sending : t.submit}
      </button>
    </form>
  )
}
