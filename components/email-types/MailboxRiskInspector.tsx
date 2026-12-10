'use client'

import { useState } from 'react'
import { AlertTriangle, Check, HelpCircle, ShieldAlert, Mail, Server } from 'lucide-react'
import type { EmailTypeSlug } from '@/lib/emailTypesData'

export type MailboxInspectorKey = 'hub' | EmailTypeSlug

interface InspectorSample {
  id: string
  label: string
  address: string
  classification: string
  tone: 'good' | 'warn' | 'bad' | 'muted'
  headerHint: string
  trace: string[]
  guidance: string
}

const SAMPLES: Record<MailboxInspectorKey, { panelTitle: string; rows: InspectorSample[] }> = {
  hub: {
    panelTitle: 'mailbox_taxonomy_samples.csv',
    rows: [
      {
        id: 'hub-1',
        label: 'System Sender / Do-Not-Reply',
        address: 'noreply@billing-notices.example',
        classification: 'No-Reply Queue',
        tone: 'bad',
        headerHint: 'Blocks incoming human replies',
        trace: ['Detected prefix: noreply@', 'Zero two-way engagement signal', 'Exclude from B2B prospect sequences'],
        guidance:
          'Sending cold outreach to noreply@ addresses returns zero replies, while using noreply@ as a From sender raises customer spam reports.',
      },
      {
        id: 'hub-2',
        label: 'Executive Apple Mail Priority',
        address: 'vp.product@northstar-app.example',
        classification: 'AI-Managed Inbox',
        tone: 'warn',
        headerHint: 'Apple Intelligence + Gemini summary',
        trace: ['MX: Microsoft 365 + AI Triage', 'Opening text parsed before open', 'Verified Deliverable & DKIM aligned'],
        guidance:
          'Modern AI mail apps summarize opening sentences right inside list previews. Lead with clear plain text and verify deliverability upfront.',
      },
      {
        id: 'hub-3',
        label: 'RFC 2142 Abuse Endpoint',
        address: 'abuse@pinecrest-net.example',
        classification: 'Compliance / FBL Desk',
        tone: 'bad',
        headerHint: 'RFC 2142 network operations mailbox',
        trace: ['Detected RFC 2142 role: abuse@', 'Receives ARF complaint loops', 'Suppress permanently from outbound lists'],
        guidance:
          'Maintain abuse@ on your own domains to catch incidents early, and always suppress external abuse@ and postmaster@ addresses from sales lists.',
      },
      {
        id: 'hub-4',
        label: 'Named Decision Maker (Accept-All)',
        address: 'director.ops@crestline-mfg.example',
        classification: 'Verified Corporate',
        tone: 'good',
        headerHint: 'Catch-all resolved at 98.5% accuracy',
        trace: ['Accept-all server confirmed', 'Deep mailbox verification passed', 'Safe Deliverable corporate buyer'],
        guidance:
          'Unlike automated system aliases, verified named contacts behind catch-all domains convert cleanly without triggering bounce spikes.',
      },
    ],
  },
  'no-reply-emails': {
    panelTitle: 'noreply_header_inspector.eml',
    rows: [
      {
        id: 'nr-1',
        label: 'Unmonitored Blackhole Sender',
        address: 'noreply@shop-alerts.example',
        classification: 'Blocks Replies',
        tone: 'bad',
        headerHint: 'No Reply-To header configured',
        trace: ['From: noreply@shop-alerts.example', 'Reply-To: missing', 'Customer complaints route to Spam'],
        guidance:
          'Blocking customer replies cuts positive Gmail and Outlook engagement signals and pushes confused buyers toward clicking Report Spam.',
      },
      {
        id: 'nr-2',
        label: 'Hard Rejection Do-Not-Reply',
        address: 'do-not-reply@portal-saas.example',
        classification: '550 Auto-Reject',
        tone: 'bad',
        headerHint: 'Replies bounce immediately',
        trace: ['From: do-not-reply@portal-saas.example', 'Inbound replies get 550 bounce', 'High friction under GDPR inquiries'],
        guidance:
          'Automated rejection errors frustrate users trying to ask billing questions or exercise GDPR consent requests cleanly.',
      },
      {
        id: 'nr-3',
        label: 'Monitored Brand + Reply-To Desk',
        address: 'updates@portal-saas.example',
        classification: 'Recommended Pattern',
        tone: 'good',
        headerHint: 'Reply-To: support@portal-saas.example',
        trace: ['From: updates@portal-saas.example', 'Reply-To routed to helpdesk queue', 'Auto-Submitted vacation mails filtered'],
        guidance:
          'Separating From identity from a filtered Reply-To support queue keeps customer answers open without flooding human inbox views.',
      },
      {
        id: 'nr-4',
        label: 'Inbound Prospect List Hit',
        address: 'no-reply@vendor-directory.example',
        classification: 'Suppress on CSV',
        tone: 'warn',
        headerHint: 'Scraped vendor notification prefix',
        trace: ['Prefix matches automated sender', 'Removed via Role Account Checker', 'Saves cold outreach daily volume'],
        guidance:
          'Scrub inbound no-reply@ rows out of outbound sales spreadsheets before launch so reps never burn daily send quotas on automation.',
      },
    ],
  },
  'ai-managed-mailboxes': {
    panelTitle: 'ai_inbox_triage_audit.log',
    rows: [
      {
        id: 'ai-1',
        label: 'Apple Intelligence Mail Preview',
        address: 'founder@summit-cloud.example',
        classification: 'AI Summarized',
        tone: 'good',
        headerHint: 'Text opening extracted by Mail app',
        trace: ['Pre-header replaced by body summary', 'Clear HTML text in lines 1 and 2', 'Priority eligibility passed'],
        guidance:
          'Apple Mail summarizes the core ask right in the inbox list. Put dates, value, and intent in live HTML text inside sentence one.',
      },
      {
        id: 'ai-2',
        label: 'Image-Only Promotional Flyer',
        address: 'buyer@retail-group.example',
        classification: 'Poor AI Summary',
        tone: 'warn',
        headerHint: 'Zero readable opening text',
        trace: ['Body relies on PNG banner graphics', 'Gemini & Apple Mail skip image copy', 'Routed to Promotions digest'],
        guidance:
          'When text is locked inside banner graphics, AI inbox summaries render vague fragments or footer links, lowering open intent.',
      },
      {
        id: 'ai-3',
        label: 'Gmail Gemini Unverified Domain',
        address: 'vp.sales@horizon-tech.example',
        classification: 'Auth Quarantine',
        tone: 'bad',
        headerHint: 'Missing DMARC alignment + bounces',
        trace: ['Domain DMARC policy missing', 'Prior hard bounce rate above 3%', 'Filtered out before AI Priority tier'],
        guidance:
          'No AI assistant promotes unauthenticated mail from noisy domains. Fix SPF, DKIM, and DMARC and verify prospect lists cleanly first.',
      },
      {
        id: 'ai-4',
        label: 'OAuth AI Gatekeeper Assistant',
        address: 'exec@redwood-ventures.example',
        classification: 'AI Challenge Bot',
        tone: 'muted',
        headerHint: 'Automated screening reply received',
        trace: ['Inbox guarded by AI triage agent', 'Verified sender passed authentication', 'Flagged for concise single ask'],
        guidance:
          'Executive AI gatekeepers drop deceptive Re: subjects and multi-paragraph pitches immediately. Keep messages factual, short, and honest.',
      },
    ],
  },
  'email-abuse': {
    panelTitle: 'arf_feedback_loop_sample.eml',
    rows: [
      {
        id: 'ab-1',
        label: 'RFC 2142 Abuse Mailbox',
        address: 'abuse@sender-domain.example',
        classification: 'Own Domain Desk',
        tone: 'good',
        headerHint: 'Required compliance contact',
        trace: ['MX resolves and accepts complaints', 'Monitored by deliverability ops', 'Catches spoofing and FBL alerts early'],
        guidance:
          'Host active abuse@ and postmaster@ inboxes on every sending domain so ISP and security alerts reach your team right away.',
      },
      {
        id: 'ab-2',
        label: 'Yahoo CFL ARF Payload',
        address: 'fbl-intake@esp-ops.example',
        classification: 'RFC 5965 Report',
        tone: 'warn',
        headerHint: 'Feedback-Type: abuse (DKIM mapped)',
        trace: ['Signed DKIM domain verified', 'ARF complaint parsed automatically', 'Complaining recipient suppressed'],
        guidance:
          'Enrolling DKIM domains in Yahoo Sender Hub Complaint Feedback Loop feeds automated ARF notices so repeat complaints drop fast.',
      },
      {
        id: 'ab-3',
        label: 'Google Feedback-ID Header',
        address: 'Feedback-ID: camp42:cust9:promo:espid',
        classification: 'Postmaster FBL',
        tone: 'good',
        headerHint: 'Aggregated spam rate telemetry',
        trace: ['Header embedded on bulk sends', 'Zero user PII exposed per Gmail policy', 'Tracks spam rate below 0.3% ceiling'],
        guidance:
          'High-volume Gmail senders embed Feedback-ID headers to track campaign-level complaint spikes inside Google Postmaster Tools.',
      },
      {
        id: 'ab-4',
        label: 'Scraped Abuse Contact in CSV',
        address: 'abuse@target-corp.example',
        classification: 'Suppress on Sales CSV',
        tone: 'bad',
        headerHint: 'RFC 2142 role found in scrape',
        trace: ['Matches RFC 2142 abuse@ pattern', 'Blocked ahead of sequence launch', 'Prevents instant DNSBL escalation'],
        guidance:
          'Sending cold sales outreach to another company’s abuse@ or postmaster@ inbox routes straight to anti-abuse admins. Always strip them.',
      },
    ],
  },
}

const BADGE_STYLE: Record<InspectorSample['tone'], string> = {
  good: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  warn: 'bg-amber-50 text-amber-800 border-amber-200',
  bad: 'bg-rose-50 text-rose-700 border-rose-200',
  muted: 'bg-slate-100 text-slate-700 border-slate-200',
}

function StatusIcon({ tone }: { tone: InspectorSample['tone'] }) {
  if (tone === 'good') return <Check className="w-3.5 h-3.5 text-emerald-600" strokeWidth={2.5} />
  if (tone === 'warn') return <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
  if (tone === 'bad') return <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
  return <HelpCircle className="w-3.5 h-3.5 text-slate-500" />
}

export default function MailboxRiskInspector({ topic }: { topic: MailboxInspectorKey }) {
  const sample = SAMPLES[topic]
  const [selectedId, setSelectedId] = useState(sample.rows[0].id)
  const active = sample.rows.find((r) => r.id === selectedId) ?? sample.rows[0]

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.06)] overflow-hidden">
      <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Mail className="w-4 h-4 text-indigo-600 shrink-0" />
          <span className="font-mono text-xs font-semibold text-slate-700 truncate">{sample.panelTitle}</span>
        </div>
        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
          Live Signal Inspector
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
                    <p className="font-mono text-xs font-bold text-slate-900 truncate">{row.address}</p>
                    <p className="text-[11px] text-slate-500 truncate mt-0.5">{row.label}</p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-bold shrink-0 ${BADGE_STYLE[row.tone]}`}
                  >
                    <StatusIcon tone={row.tone} />
                    {row.classification}
                  </span>
                </div>
              </button>
            )
          })}
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 text-slate-700 font-semibold">
              <Server className="w-3.5 h-3.5 text-indigo-600" />
              Signal: <strong className="text-slate-900">{active.headerHint}</strong>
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
            {active.guidance}
          </p>
        </div>
      </div>
    </div>
  )
}
