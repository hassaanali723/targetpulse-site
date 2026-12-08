'use client'

import { useState } from 'react'
import { Check, HelpCircle, Server, ShieldAlert, X, MailCheck } from 'lucide-react'
import type { VerifyForWave2Slug } from '@/lib/verifyForWave2Data'

interface SequencerSampleRow {
  id: string
  prospect: string
  email: string
  sourceHint: string
  nativeState: string
  giggalStatus: 'Deliverable' | 'Undeliverable' | 'Role-Based' | 'Unknown (Refunded)'
  tone: 'good' | 'bad' | 'warn' | 'muted'
  mxHost: string
  trace: string[]
  explanation: string
}

const SEQUENCER_SAMPLES: Record<VerifyForWave2Slug, { fileName: string; rows: SequencerSampleRow[] }> = {
  salesloft: {
    fileName: 'salesloft_people_import.csv',
    rows: [
      {
        id: 'sl-1',
        prospect: 'VP Operations, Northbridge Supply',
        email: 'vp.ops@northbridge-supply.example',
        sourceHint: 'Enterprise catch-all account for cadence enrollment',
        nativeState: 'Unverified CSV Row',
        giggalStatus: 'Deliverable',
        tone: 'good',
        mxHost: 'aspmx.l.google.com',
        trace: ['MX lookup: Google Workspace', 'Catch-all perimeter confirmed', 'Mailbox verified Deliverable (98.5% accuracy)'],
        explanation:
          'Standard tools stamp accept-all accounts as Risky. Giggal.ai confirms this buyer inbox receives mail so your Salesloft cadence reaches a real decision maker.',
      },
      {
        id: 'sl-2',
        prospect: 'Director of IT, Beacon FinTech',
        email: 'former.it@beacon-fintech.example',
        sourceHint: 'Departed contact behind Mimecast gateway',
        nativeState: 'Queued for Cadence',
        giggalStatus: 'Undeliverable',
        tone: 'bad',
        mxHost: 'mx-inbound-1.mimecast.com',
        trace: ['Gateway detected: Mimecast SEG', 'Live mailbox probe finished', 'Mailbox disabled after employee exit'],
        explanation:
          'Importing dead records burns your Salesloft Domain Send Limit (5/day per domain) and logs hard bounces. Giggal.ai blocks bad rows before upload.',
      },
      {
        id: 'sl-3',
        prospect: 'Shared Sales Desk, Oakleaf Software',
        email: 'sales@oakleaf-app.example',
        sourceHint: 'Role inbox mixed into directory export',
        nativeState: 'CSV Email Present',
        giggalStatus: 'Role-Based',
        tone: 'warn',
        mxHost: 'oakleaf-app.mail.protection.outlook.com',
        trace: ['MX active: Microsoft 365', 'Attribute flag: role_account = true', 'Recommended for removal'],
        explanation:
          'Shared mailboxes drive high complaint rates in outbound cadences. Flagging role accounts keeps personal Salesloft sequences focused on named buyers.',
      },
      {
        id: 'sl-4',
        prospect: 'Head of Security, Harbor Bank',
        email: 'ciso@harbor-bank.example',
        sourceHint: 'Strict gateway returned temporary deferral',
        nativeState: 'Pending Upload',
        giggalStatus: 'Unknown (Refunded)',
        tone: 'muted',
        mxHost: 'mxb-security.harbor-bank.example',
        trace: ['Host returned 451 temporary defer', 'Labeled Unknown transparently', '1 credit refunded automatically'],
        explanation:
          'When a strict bank gateway applies temporary greylisting, Giggal.ai reports Unknown plainly and refunds your verification credit immediately.',
      },
    ],
  },
  waalaxy: {
    fileName: 'waalaxy_email_finder_export.csv',
    rows: [
      {
        id: 'wx-1',
        prospect: 'Head of Growth, Redstone Commerce',
        email: 'growth@redstone-commerce.example',
        sourceHint: 'Waalaxy Email Finder marked Risky / Catch-All',
        nativeState: 'Risky / Catch-All',
        giggalStatus: 'Deliverable',
        tone: 'good',
        mxHost: 'aspmx.l.google.com',
        trace: ['MX lookup: Google Workspace', 'Catch-all resolved at 98.5% accuracy', 'Inbox confirmed active and Deliverable'],
        explanation:
          'Waalaxy tags catch-all companies as Risky by default. Giggal.ai verifies real mailboxes so you do not discard qualified LinkedIn prospects.',
      },
      {
        id: 'wx-2',
        prospect: 'RevOps Manager, Brightpath Cloud',
        email: 'former.ops@brightpath-cloud.example',
        sourceHint: 'Old Valid export aged 8 months',
        nativeState: 'Valid (Cached)',
        giggalStatus: 'Undeliverable',
        tone: 'bad',
        mxHost: 'mxa-001.pphosted.com',
        trace: ['Gateway: Proofpoint SEG', 'Live mailbox check ran', 'Mailbox deactivated at recipient domain'],
        explanation:
          'LinkedIn job turnover turns old Valid exports into hard bounces. Pre-cleaning rescues sender domains before automated email steps launch.',
      },
      {
        id: 'wx-3',
        prospect: 'General Inquiries, Silverline Co',
        email: 'contact@silverline-co.example',
        sourceHint: 'Dropcontact pattern fallback picked group inbox',
        nativeState: 'Valid (Shared)',
        giggalStatus: 'Role-Based',
        tone: 'warn',
        mxHost: 'silverline-co.mail.protection.outlook.com',
        trace: ['MX active: Microsoft 365', 'Flagged as Role-Based alias', 'Route to LinkedIn-only sequence'],
        explanation:
          'Instead of sending cold emails to shared contact@ addresses, keep those buyers inside a LinkedIn-only Waalaxy campaign.',
      },
      {
        id: 'wx-4',
        prospect: 'VP Product, Ironclad Systems',
        email: 'vp.product@ironclad-sys.example',
        sourceHint: 'Recipient server rate-limited verification check',
        nativeState: 'Risky',
        giggalStatus: 'Unknown (Refunded)',
        tone: 'muted',
        mxHost: 'mail.ironclad-sys.example',
        trace: ['Server returned temporary 4xx defer', 'Marked Unknown cleanly', '1 credit returned automatically'],
        explanation:
          'Any check returning Unknown on a rate-limited server earns an automatic 1-credit refund with zero billing for uncertain rows.',
      },
    ],
  },
  'reply-io': {
    fileName: 'reply_people_upload.csv',
    rows: [
      {
        id: 'rp-1',
        prospect: 'Chief Marketing Officer, Clearview Media',
        email: 'cmo@clearview-media.example',
        sourceHint: 'Native partner labeled Catch-all (spent 1 credit)',
        nativeState: 'Catch-all',
        giggalStatus: 'Deliverable',
        tone: 'good',
        mxHost: 'clearview-media.mail.protection.outlook.com',
        trace: ['MX: Microsoft 365 Enterprise', 'Accept-all barrier tested', 'Active mailbox verified Deliverable'],
        explanation:
          'Reply.io native validation stamps accept-all servers as Catch-all without resolving them. Giggal.ai confirms this executive inbox is safe to sequence.',
      },
      {
        id: 'rp-2',
        prospect: 'Sales Director, Westgate Robotics',
        email: 'departed.sales@westgate-bot.example',
        sourceHint: 'Would push sequence near 8% auto-pause trigger',
        nativeState: 'Risky',
        giggalStatus: 'Undeliverable',
        tone: 'bad',
        mxHost: 'mx-inbound-2.mimecast.com',
        trace: ['Gateway: Mimecast SEG', 'Mailbox existence tested', 'No active mailbox at domain'],
        explanation:
          'Catching dead addresses before People upload saves Reply.io validation credits and avoids triggering bounce warnings (~4%) or auto-pauses (~8%).',
      },
      {
        id: 'rp-3',
        prospect: 'Support Team, Harborline Logistics',
        email: 'support@harborline-log.example',
        sourceHint: 'Generic alias imported alongside personal contacts',
        nativeState: 'Valid (Partner)',
        giggalStatus: 'Role-Based',
        tone: 'warn',
        mxHost: 'aspmx.l.google.com',
        trace: ['MX active: Google Workspace', 'Detected Role-Based prefix', 'Segmented before People upload'],
        explanation:
          'Removing support@ and info@ mailboxes prevents ticket auto-responders and spam reports inside automated Reply.io follow-ups.',
      },
      {
        id: 'rp-4',
        prospect: 'VP Finance, Meridian Health',
        email: 'vp.finance@meridian-health.example',
        sourceHint: 'Hospital MX returned temporary deferral',
        nativeState: 'Unchecked',
        giggalStatus: 'Unknown (Refunded)',
        tone: 'muted',
        mxHost: 'mx1.meridian-health.example',
        trace: ['451 temporary deferral returned', 'Tagged Unknown transparently', '1 credit refunded immediately'],
        explanation:
          'Whenever an enterprise mail server defers connections temporarily, Giggal.ai marks Unknown and refunds the credit automatically.',
      },
    ],
  },
  'la-growth-machine': {
    fileName: 'lgm_multichannel_audience.csv',
    rows: [
      {
        id: 'lgm-1',
        prospect: 'Founder, Pinecrest Advisory',
        email: 'founder@pinecrest-adv.example',
        sourceHint: 'LGM default setting blocked email step on catch-all',
        nativeState: 'Risky (Email Skipped)',
        giggalStatus: 'Deliverable',
        tone: 'good',
        mxHost: 'aspmx.l.google.com',
        trace: ['MX: Google Workspace', 'Catch-all resolved at 98.5% accuracy', 'Ready for full LinkedIn + Email LGM step'],
        explanation:
          'LGM skips catch-all email touches unless risky sending is enabled. Pre-verifying with Giggal.ai recovers valid buyers safely without bounce exposure.',
      },
      {
        id: 'lgm-2',
        prospect: 'VP Sales, Copperfield Security',
        email: 'old.vp@copperfield-sec.example',
        sourceHint: 'Would bounce immediately if risky toggle is switched on',
        nativeState: 'Risky / Catch-All',
        giggalStatus: 'Undeliverable',
        tone: 'bad',
        mxHost: 'mxa-002.pphosted.com',
        trace: ['Gateway: Proofpoint SEG', 'Deep check completed', 'Route to LinkedIn-only LGM audience'],
        explanation:
          'Turning on LGM risky emails sends to dead mailboxes like this. Route Undeliverable prospects strictly into LinkedIn-only LGM steps instead.',
      },
      {
        id: 'lgm-3',
        prospect: 'Admin Inbox, Greenfield Partners',
        email: 'office@greenfield-prt.example',
        sourceHint: 'Role inbox pulled from directory enrichment',
        nativeState: 'Verified Work',
        giggalStatus: 'Role-Based',
        tone: 'warn',
        mxHost: 'greenfield-prt.mail.protection.outlook.com',
        trace: ['MX: Microsoft 365', 'role_account = true flagged', 'Exclude from cold multi-channel flow'],
        explanation:
          'Shared office@ addresses hurt reply rates and sender trust. Keep LGM email steps reserved exclusively for verified named decision makers.',
      },
      {
        id: 'lgm-4',
        prospect: 'CTO, Ridgeway Systems',
        email: 'cto@ridgeway-sys.example',
        sourceHint: 'Strict host throttled check response',
        nativeState: 'Enrich Pending',
        giggalStatus: 'Unknown (Refunded)',
        tone: 'muted',
        mxHost: 'mx.ridgeway-sys.example',
        trace: ['Temporary 4xx host deferral', 'Reported Unknown accurately', '1 credit automatically refunded'],
        explanation:
          'If a mail host greylists the probe, Giggal.ai keeps your data honest as Unknown and refunds 1 credit back to your balance.',
      },
    ],
  },
  'outreach-io': {
    fileName: 'outreach_bulk_create_utf8.csv',
    rows: [
      {
        id: 'out-1',
        prospect: 'SVP Revenue, Summit Enterprise',
        email: 'svp.rev@summit-enterprise.example',
        sourceHint: 'Fortune 1000 target mapped to Account Name',
        nativeState: 'Bulk Create Ready',
        giggalStatus: 'Deliverable',
        tone: 'good',
        mxHost: 'summit-enterprise.mail.protection.outlook.com',
        trace: ['MX: Microsoft 365 Enterprise', 'Catch-all verification passed', 'Safe for Sequence Throttle enrollment'],
        explanation:
          'Enterprise accounts mapped cleanly to Account Name inside Outreach pass Giggal catch-all verification so throttled rep touches reach real executives.',
      },
      {
        id: 'out-2',
        prospect: 'IT Procurement, Valley Manufacturing',
        email: 'gone.buyer@valley-mfg.example',
        sourceHint: 'Would opt-out with Invalid Email bounce & eat throttle slot',
        nativeState: 'Unverified Row',
        giggalStatus: 'Undeliverable',
        tone: 'bad',
        mxHost: 'mx-inbound-1.mimecast.com',
        trace: ['Gateway: Mimecast SEG', 'Mailbox check failed', 'Stripped ahead of UTF-8 Bulk Create'],
        explanation:
          'Preventing dead prospects from entering Outreach protects Sequence Throttle daily caps and avoids Invalid Email bounces against corporate domains.',
      },
      {
        id: 'out-3',
        prospect: 'Vendor Desk, Lakeside Health',
        email: 'vendors@lakeside-health.example',
        sourceHint: 'Shared team alias in CRM export',
        nativeState: 'Duplicate-Free',
        giggalStatus: 'Role-Based',
        tone: 'warn',
        mxHost: 'aspmx.l.google.com',
        trace: ['MX: Google Workspace', 'Role-Based prefix detected', 'Flagged before Account mapping'],
        explanation:
          'Filtering Role-Based aliases prior to Actions -> Bulk Create keeps Outreach rep sequences focused strictly on named buying committee stakeholders.',
      },
      {
        id: 'out-4',
        prospect: 'Chief Counsel, Fortress Financial',
        email: 'counsel@fortress-fin.example',
        sourceHint: 'Banking security gateway returned temporary deferral',
        nativeState: 'CSV Row Valid',
        giggalStatus: 'Unknown (Refunded)',
        tone: 'muted',
        mxHost: 'gate.fortress-fin.example',
        trace: ['Gateway issued 451 temporary defer', 'Labeled Unknown cleanly', '1 credit refunded automatically'],
        explanation:
          'Financial institutions often impose strict greylisting delays. Giggal.ai outputs Unknown accurately and automatically refunds 1 credit.',
      },
    ],
  },
}

const BADGE_STYLE: Record<SequencerSampleRow['tone'], string> = {
  good: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  bad: 'bg-rose-50 text-rose-700 border-rose-200',
  warn: 'bg-amber-50 text-amber-800 border-amber-200',
  muted: 'bg-slate-100 text-slate-700 border-slate-200',
}

function StatusIcon({ tone }: { tone: SequencerSampleRow['tone'] }) {
  if (tone === 'good') return <Check className="w-3.5 h-3.5 text-emerald-600" strokeWidth={2.5} />
  if (tone === 'bad') return <X className="w-3.5 h-3.5 text-rose-600" strokeWidth={2.5} />
  if (tone === 'warn') return <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
  return <HelpCircle className="w-3.5 h-3.5 text-slate-500" />
}

export default function SequencerCsvInspector({ platform }: { platform: VerifyForWave2Slug }) {
  const sample = SEQUENCER_SAMPLES[platform]
  const [selectedId, setSelectedId] = useState(sample.rows[0].id)
  const active = sample.rows.find((r) => r.id === selectedId) ?? sample.rows[0]

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.06)] overflow-hidden">
      <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <MailCheck className="w-4 h-4 text-indigo-600 shrink-0" />
          <span className="font-mono text-xs font-semibold text-slate-700 truncate">{sample.fileName}</span>
        </div>
        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
          Pre-send CSV Inspector
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        <div className="space-y-2">
          {sample.rows.map((row) => {
            const isSelected = row.id === active.id
            return (
              <button
                key={row.id}
                type="button"
                onClick={() => setSelectedId(row.id)}
                className={`w-full text-left p-3 rounded-xl border transition-all ${
                  isSelected
                    ? 'border-indigo-300 bg-indigo-50/40 shadow-sm'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-mono text-xs font-bold text-slate-900 truncate">{row.email}</p>
                    <p className="text-[11px] text-slate-500 truncate mt-0.5">{row.prospect}</p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-bold shrink-0 ${BADGE_STYLE[row.tone]}`}
                  >
                    <StatusIcon tone={row.tone} />
                    {row.giggalStatus}
                  </span>
                </div>
              </button>
            )
          })}
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-slate-600 font-semibold">
              Sequencer state: <strong className="text-slate-900">{active.nativeState}</strong>
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-600">
              <Server className="w-3.5 h-3.5 text-indigo-600" />
              {active.mxHost}
            </span>
          </div>

          <ul className="space-y-1.5">
            {active.trace.map((line) => (
              <li key={line} className="text-xs font-medium text-slate-700 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0" />
                <span>{line}</span>
              </li>
            ))}
          </ul>

          <p className="text-xs text-slate-600 leading-relaxed pt-2 border-t border-slate-200/80">
            {active.explanation}
          </p>
        </div>
      </div>
    </div>
  )
}
