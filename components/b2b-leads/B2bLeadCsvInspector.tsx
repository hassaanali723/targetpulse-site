'use client'

import { useState } from 'react'
import { Check, HelpCircle, Server, ShieldAlert, X, MailCheck } from 'lucide-react'
import type { B2bLeadSlug } from '@/lib/b2bLeadsData'

export type B2bInspectorKey = 'hub' | B2bLeadSlug

interface LeadSampleRow {
  id: string
  company: string
  email: string
  sourceHint: string
  nativeStatus: string
  giggalStatus: 'Deliverable' | 'Undeliverable' | 'Role-Based' | 'Unknown (Refunded)'
  tone: 'good' | 'bad' | 'warn' | 'muted'
  mxHost: string
  trace: string[]
  explanation: string
}

const SAMPLES: Record<B2bInspectorKey, { fileName: string; rows: LeadSampleRow[] }> = {
  hub: {
    fileName: 'b2b_lead_database_sample.csv',
    rows: [
      {
        id: 'hub-1',
        company: 'Northstar Logistics (Evaboot Export)',
        email: 'vp.ops@northstar-freight.example',
        sourceHint: 'Sales Navigator buyer on Google Workspace catch-all',
        nativeStatus: 'Riskier (Catch-All)',
        giggalStatus: 'Deliverable',
        tone: 'good',
        mxHost: 'aspmx.l.google.com',
        trace: ['MX lookup: Google Workspace', 'Catch-all server confirmed', 'Live mailbox verified (98.5% accuracy)'],
        explanation:
          'Standard tools stamp accept-all enterprise domains as Riskier. Giggal.ai confirms this buyer inbox actually exists so you do not lose qualified leads.',
      },
      {
        id: 'hub-2',
        company: 'Meridian SaaS (RocketReach Export)',
        email: 'director.it@meridian-cloud.example',
        sourceHint: 'Profile lookup aged 9 months behind Mimecast gateway',
        nativeStatus: 'Verified Grade',
        giggalStatus: 'Undeliverable',
        tone: 'bad',
        mxHost: 'us-smtp-inbound-1.mimecast.com',
        trace: ['Gateway detected: Mimecast SEC', 'Deep mailbox check completed', 'Employee departed, mailbox disabled'],
        explanation:
          'Job changes turn previously indexed emails into dead accounts behind security gateways. Giggal.ai prunes departed buyers before launch.',
      },
      {
        id: 'hub-3',
        company: 'Crestline Software (Skrapp.io Export)',
        email: 'sales@crestline-app.example',
        sourceHint: 'Domain search pulled shared team inbox',
        nativeStatus: 'Valid (Shared)',
        giggalStatus: 'Role-Based',
        tone: 'warn',
        mxHost: 'crestline-app.mail.protection.outlook.com',
        trace: ['Domain MX active: Microsoft 365', 'Attribute flag: role_account = true', 'Recommended for segmentation'],
        explanation:
          'B2B finders mix shared aliases such as sales@ alongside personal addresses. Giggal.ai flags role accounts cleanly so outbound reps filter them.',
      },
      {
        id: 'hub-4',
        company: 'Redwood Hosting (SignalHire Export)',
        email: 'founder@redwood-servers.example',
        sourceHint: 'Target mail server returned temporary deferral',
        nativeStatus: 'Pending',
        giggalStatus: 'Unknown (Refunded)',
        tone: 'muted',
        mxHost: 'mail.redwood-servers.example',
        trace: ['Server returned 451 temporary defer', 'Marked Unknown transparently', '1 credit refunded automatically'],
        explanation:
          'When a strict host throttles probes with temporary greylisting, Giggal.ai outputs Unknown cleanly and refunds your credit immediately.',
      },
    ],
  },
  signalhire: {
    fileName: 'signalhire_export_sample.csv',
    rows: [
      {
        id: 'sh-1',
        company: 'Harbor Health Systems',
        email: 'cto@harbor-health.example',
        sourceHint: 'Primary work email on Microsoft 365 catch-all',
        nativeStatus: 'Confidence High',
        giggalStatus: 'Deliverable',
        tone: 'good',
        mxHost: 'harbor-health.mail.protection.outlook.com',
        trace: ['MX: Microsoft 365', 'Catch-all routing detected', 'Mailbox active and Deliverable'],
        explanation:
          'SignalHire work rows often sit behind Microsoft 365 catch-all setups. Deep mailbox verification confirms the inbox receives mail safely.',
      },
      {
        id: 'sh-2',
        company: 'Apex Recruiting Profile',
        email: 'former.recruiter@apex-talent.example',
        sourceHint: 'Indexed 11 months ago prior to job move',
        nativeStatus: 'Verified Match',
        giggalStatus: 'Undeliverable',
        tone: 'bad',
        mxHost: 'aspmx.l.google.com',
        trace: ['MX: Google Workspace', 'Live mailbox check failed (550 5.1.1)', 'Flagged Undeliverable'],
        explanation:
          'Older SignalHire profile reveals go dead after job changes. Live re-verification before campaign launch stops unnecessary hard bounces.',
      },
      {
        id: 'sh-3',
        company: 'Vanguard Engineering',
        email: 'talent@vanguard-eng.example',
        sourceHint: 'Secondary shared inbox from company profile',
        nativeStatus: 'Work Email',
        giggalStatus: 'Role-Based',
        tone: 'warn',
        mxHost: 'mail.vanguard-eng.example',
        trace: ['Domain MX valid', 'Flag: role_account = true', 'Separate from 1-to-1 SDR outreach'],
        explanation:
          'Giggal.ai separates departmental queues like talent@ or info@ from named individual buyers inside SignalHire exports.',
      },
      {
        id: 'sh-4',
        company: 'Summit Regional Bank',
        email: 'vp.risk@summit-bank.example',
        sourceHint: 'Greylisted financial gateway during check',
        nativeStatus: 'Pending',
        giggalStatus: 'Unknown (Refunded)',
        tone: 'muted',
        mxHost: 'mx1.summit-bank.example',
        trace: ['Gateway issued 451 retry later', 'Result: Unknown', 'Credit refunded to account'],
        explanation:
          'Strict financial gateways that temporarily defer requests trigger automatic credit refunds inside Giggal.ai.',
      },
    ],
  },
  skrapp: {
    fileName: 'skrapp_leads_export.csv',
    rows: [
      {
        id: 'sk-1',
        company: 'Cobalt Data Corp',
        email: 'head.growth@cobalt-data.example',
        sourceHint: 'Exported under Skrapp Catch-all checkbox',
        nativeStatus: 'Catch-all',
        giggalStatus: 'Deliverable',
        tone: 'good',
        mxHost: 'aspmx.l.google.com',
        trace: ['MX: Google Workspace', 'Skrapp stopped at Catch-all', 'Giggal confirmed inbox Deliverable'],
        explanation:
          'Default Skrapp downloads bundle Catch-all rows with Valid rows. Giggal.ai validates real catch-all buyers so you send without fear.',
      },
      {
        id: 'sk-2',
        company: 'Boreal Logistics',
        email: 'j.miller@boreal-freight.example',
        sourceHint: 'Pattern guess on catch-all server',
        nativeStatus: 'Catch-all',
        giggalStatus: 'Undeliverable',
        tone: 'bad',
        mxHost: 'boreal-freight.mail.protection.outlook.com',
        trace: ['Catch-all domain probed', 'Specific mailbox missing behind catch-all', 'Removed before bounce'],
        explanation:
          'First-initial pattern guesses on catch-all domains easily bounce when staff use full first names. Giggal.ai blocks the wrong pattern.',
      },
      {
        id: 'sk-3',
        company: 'Lumen Manufacturing',
        email: 'info@lumen-mfg.example',
        sourceHint: 'Domain search extracted generic mailbox',
        nativeStatus: 'Valid',
        giggalStatus: 'Role-Based',
        tone: 'warn',
        mxHost: 'mail.lumen-mfg.example',
        trace: ['MX confirmed', 'Flag: role_account = true', 'Filter out for cold sales sequences'],
        explanation:
          'Even valid shared info@ inboxes can route to support staff who click spam reports. Giggal.ai marks role rows clearly.',
      },
      {
        id: 'sk-4',
        company: 'Orion Defense Labs',
        email: 'vp.ops@orion-labs.example',
        sourceHint: 'Rate-limited during rapid Skrapp scrape',
        nativeStatus: 'Pending',
        giggalStatus: 'Unknown (Refunded)',
        tone: 'muted',
        mxHost: 'mxa.seg-gateway.example',
        trace: ['Temporary defer detected', 'Marked Unknown', '1 credit automatically refunded'],
        explanation:
          'Pending Skrapp timeouts get checked cleanly, with any remaining temporary Unknown automatically refunded.',
      },
    ],
  },
  evaboot: {
    fileName: 'evaboot_sales_nav_export.csv',
    rows: [
      {
        id: 'ev-1',
        company: 'BrightPath Consulting',
        email: 'partner@brightpath-advisors.example',
        sourceHint: 'Labeled Riskier on Google Workspace catch-all',
        nativeStatus: 'Riskier',
        giggalStatus: 'Deliverable',
        tone: 'good',
        mxHost: 'aspmx.l.google.com',
        trace: ['MX: Google Workspace', 'Evaboot stamped Riskier (83% pool)', 'Deep check verified inbox valid'],
        explanation:
          'Evaboot exports Riskier catch-all emails without pre-filtering. Giggal.ai resolves them at 98.5% accuracy so valid decision-makers stay in your list.',
      },
      {
        id: 'ev-2',
        company: 'Clearwater Security',
        email: 'vp.sales@clearwater-sec.example',
        sourceHint: 'Riskier guess behind Proofpoint SEG',
        nativeStatus: 'Riskier',
        giggalStatus: 'Undeliverable',
        tone: 'bad',
        mxHost: 'mxa-001234.gslb.pphosted.com',
        trace: ['Gateway: Proofpoint SEG', 'Evaboot Riskier unresolved', 'Giggal confirmed inbox does not exist'],
        explanation:
          'Unfiltered Riskier exports carry up to 25% bounce exposure. Giggal.ai removes every dead mailbox hidden behind Proofpoint or catch-all hosts.',
      },
      {
        id: 'ev-3',
        company: 'Metro Retail Group',
        email: 'contact@metro-retail.example',
        sourceHint: 'Role fallback matched from company domain',
        nativeStatus: 'Safe',
        giggalStatus: 'Role-Based',
        tone: 'warn',
        mxHost: 'mail.metro-retail.example',
        trace: ['MX reachable', 'Flag: role_account = true', 'Separate from executive sequences'],
        explanation:
          'Giggal.ai surfaces role accounts cleanly alongside Deliverable status so you control outbound list hygiene.',
      },
      {
        id: 'ev-4',
        company: 'Pacific Timber Co',
        email: 'cfo@pacific-timber.example',
        sourceHint: 'Corporate server deferred probe',
        nativeStatus: 'Riskier',
        giggalStatus: 'Unknown (Refunded)',
        tone: 'muted',
        mxHost: 'mx.pacific-timber.example',
        trace: ['451 deferred connection', 'Marked Unknown cleanly', '1 credit refunded'],
        explanation:
          'Temporary greylisted Riskier leads cost zero wasted credits thanks to automatic Unknown refunds.',
      },
    ],
  },
  contactout: {
    fileName: 'contactout_list_export.csv',
    rows: [
      {
        id: 'co-1',
        company: 'Atlas Cloud Infrastructure',
        email: 'principal.eng@atlas-cloud.example',
        sourceHint: 'Corporate catch-all domain behind Cisco IronPort',
        nativeStatus: 'Work Email',
        giggalStatus: 'Deliverable',
        tone: 'good',
        mxHost: 'esa.atlas-cloud.example',
        trace: ['Gateway: Cisco IronPort', 'Catch-all checked directly', 'Confirmed Deliverable'],
        explanation:
          'Tech and finance leads inside ContactOut sit behind enterprise catch-alls and gateways. Giggal.ai resolves 12 SEGs directly.',
      },
      {
        id: 'co-2',
        company: 'Silverline Media',
        email: 'vp.marketing@silverline-media.example',
        sourceHint: 'Cached bulk profile diverged from extension reveal',
        nativeStatus: 'Bulk Cached',
        giggalStatus: 'Undeliverable',
        tone: 'bad',
        mxHost: 'aspmx.l.google.com',
        trace: ['MX: Google Workspace', 'Mailbox deactivated (550 rejected)', 'Removed prior to campaign'],
        explanation:
          'ContactOut support documents variance between Chrome extension reveals and bulk exports. Live checking resolves current status accurately.',
      },
      {
        id: 'co-3',
        company: 'Recruiting Contact Pool',
        email: 'alex.chen99@gmail.example',
        sourceHint: 'Personal webmail captured for talent outreach',
        nativeStatus: 'Personal Email',
        giggalStatus: 'Deliverable',
        tone: 'warn',
        mxHost: 'gmail-smtp-in.l.google.com',
        trace: ['Mailbox valid', 'Attribute flag: free_email = true', 'Exclude from cold B2B sequences'],
        explanation:
          'Even valid personal webmail addresses carry higher spam risk in cold sales. The free_email flag keeps B2B lists clean.',
      },
      {
        id: 'co-4',
        company: 'Keystone Legal Partners',
        email: 'partner@keystone-law.example',
        sourceHint: 'Law firm server throttled concurrent probes',
        nativeStatus: 'Unverified',
        giggalStatus: 'Unknown (Refunded)',
        tone: 'muted',
        mxHost: 'mx1.keystone-law.example',
        trace: ['Throttled by host firewall', 'Marked Unknown', 'Credit refunded automatically'],
        explanation:
          'Unresolved server throttles never burn verification balance.',
      },
    ],
  },
  getprospect: {
    fileName: 'getprospect_export.csv',
    rows: [
      {
        id: 'gp-1',
        company: 'Stratos Robotics',
        email: 'coo@stratos-robotics.example',
        sourceHint: 'Verifier flagged Accept-all without inbox proof',
        nativeStatus: 'Accept-all',
        giggalStatus: 'Deliverable',
        tone: 'good',
        mxHost: 'aspmx.l.google.com',
        trace: ['MX: Google Workspace', 'GetProspect returned Accept-all', 'Giggal verified mailbox Deliverable'],
        explanation:
          'GetProspect bills for Accept-all checks yet stops before confirming the inbox. Giggal.ai resolves Accept-all rows clearly at 98.5% accuracy.',
      },
      {
        id: 'gp-2',
        company: 'Pinnacle Freight',
        email: 'old.buyer@pinnacle-freight.example',
        sourceHint: 'Database export had no verification status column',
        nativeStatus: 'DB Export (No Status)',
        giggalStatus: 'Undeliverable',
        tone: 'bad',
        mxHost: 'pinnacle-freight.mail.protection.outlook.com',
        trace: ['Live mailbox check executed', 'Mailbox disabled', 'Caught stale DB lead cleanly'],
        explanation:
          'Database downloads from GetProspect hide historical status tags. Re-verifying before send traps outdated records immediately.',
      },
      {
        id: 'gp-3',
        company: 'Beacon Software',
        email: 'support@beacon-soft.example',
        sourceHint: 'Company search matched shared queue',
        nativeStatus: 'Valid',
        giggalStatus: 'Role-Based',
        tone: 'warn',
        mxHost: 'mail.beacon-soft.example',
        trace: ['Domain MX active', 'Flag: role_account = true', 'Filtered from cold SDR upload'],
        explanation:
          'Support queues bounce back auto-tickets and hurt cold sender scores.',
      },
      {
        id: 'gp-4',
        company: 'Solstice Energy',
        email: 'vp.ops@solstice-energy.example',
        sourceHint: 'Timeout returned Unknown in bulk pass',
        nativeStatus: 'Unknown',
        giggalStatus: 'Unknown (Refunded)',
        tone: 'muted',
        mxHost: 'mx1.solstice-energy.example',
        trace: ['Host deferred answer', 'Marked Unknown', '1 credit refunded'],
        explanation:
          'Temporary server deferrals never waste your verification balance.',
      },
    ],
  },
  rocketreach: {
    fileName: 'rocketreach_my_contacts.csv',
    rows: [
      {
        id: 'rr-1',
        company: 'Horizon Enterprise Systems',
        email: 'cmo@horizon-systems.example',
        sourceHint: 'Executive account behind Mimecast and catch-all',
        nativeStatus: 'Catch-All',
        giggalStatus: 'Deliverable',
        tone: 'good',
        mxHost: 'us-smtp-inbound-1.mimecast.com',
        trace: ['Gateway: Mimecast SEG', 'Catch-all verified', 'Executive mailbox confirmed valid'],
        explanation:
          'Fortune-scale RocketReach lookups sit behind Mimecast and Proofpoint. Giggal.ai confirms deliverable executive addresses cleanly.',
      },
      {
        id: 'rr-2',
        company: 'Cascade Healthcare',
        email: 'ex.vp@cascade-med.example',
        sourceHint: 'Graded Valid months ago before leadership change',
        nativeStatus: 'Verified Grade',
        giggalStatus: 'Undeliverable',
        tone: 'bad',
        mxHost: 'mxa-002211.gslb.pphosted.com',
        trace: ['Gateway: Proofpoint SEG', 'Live check failed', 'Stale leadership email removed'],
        explanation:
          'Aged executive lookups trigger hard bounces quickly. Checking RocketReach exports right before campaign start stops domain damage.',
      },
      {
        id: 'rr-3',
        company: 'Monarch Capital',
        email: 'press@monarch-cap.example',
        sourceHint: 'Corporate company reveal returned alias',
        nativeStatus: 'Verified Grade',
        giggalStatus: 'Role-Based',
        tone: 'warn',
        mxHost: 'aspmx.l.google.com',
        trace: ['MX: Google Workspace', 'Flag: role_account = true', 'Review before cold outreach'],
        explanation:
          'Giggal.ai identifies media and press aliases inside RocketReach company dumps automatically.',
      },
      {
        id: 'rr-4',
        company: 'Vertex Industrial',
        email: 'director@vertex-ind.example',
        sourceHint: 'Strict greylisting server on European domain',
        nativeStatus: 'Grade C',
        giggalStatus: 'Unknown (Refunded)',
        tone: 'muted',
        mxHost: 'mail.vertex-ind.example',
        trace: ['451 greylisting response', 'Result: Unknown', 'Credit refunded automatically'],
        explanation:
          'Any temporary Unknown outcome refunds 1 credit back automatically.',
      },
    ],
  },
  wiza: {
    fileName: 'wiza_sales_navigator_export.csv',
    rows: [
      {
        id: 'wz-1',
        company: 'Evergreen Analytics',
        email: 'vp.product@evergreen-ai.example',
        sourceHint: 'Wiza labeled Risky due to Google Workspace catch-all',
        nativeStatus: 'Risky',
        giggalStatus: 'Deliverable',
        tone: 'good',
        mxHost: 'aspmx.l.google.com',
        trace: ['MX: Google Workspace', 'Wiza marked Risky', 'Giggal verified mailbox active (98.5% accuracy)'],
        explanation:
          'Deleting Wiza Risky rows wastes monthly Sales Navigator export quotas. Giggal.ai validates real catch-all buyers cleanly.',
      },
      {
        id: 'wz-2',
        company: 'Timberline Logistics',
        email: 'bad.pattern@timberline-freight.example',
        sourceHint: 'Catch-all server hid non-existent user format',
        nativeStatus: 'Risky',
        giggalStatus: 'Undeliverable',
        tone: 'bad',
        mxHost: 'timberline-freight.mail.protection.outlook.com',
        trace: ['MX: Microsoft 365', 'Deep catch-all check ran', 'Mailbox absent behind catch-all'],
        explanation:
          'Sending Wiza Risky addresses unfiltered leads to hard bounces. Giggal.ai filters out non-existent prefixes upfront.',
      },
      {
        id: 'wz-3',
        company: 'Beacon Solutions',
        email: 'hello@beacon-solutions.example',
        sourceHint: 'Extracted domain alias during CSV enrichment',
        nativeStatus: 'Valid',
        giggalStatus: 'Role-Based',
        tone: 'warn',
        mxHost: 'mail.beacon-solutions.example',
        trace: ['Domain MX confirmed', 'Flag: role_account = true', 'Flagged for list cleaning'],
        explanation:
          'Shared hello@ and team@ rows get flagged transparently alongside valid status.',
      },
      {
        id: 'wz-4',
        company: 'Ironwood Defense',
        email: 'vp.it@ironwood-def.example',
        sourceHint: 'Perimeter gateway delayed verification check',
        nativeStatus: 'Risky',
        giggalStatus: 'Unknown (Refunded)',
        tone: 'muted',
        mxHost: 'esa.ironwood-def.example',
        trace: ['Strict gateway timeout', 'Marked Unknown', '1 credit refunded'],
        explanation:
          'Unknown checks never consume paid verification balance.',
      },
    ],
  },
  aeroleads: {
    fileName: 'aeroleads_prospects_export.csv',
    rows: [
      {
        id: 'al-1',
        company: 'BlueSky Ventures',
        email: 'partner@bluesky-vc.example',
        sourceHint: 'Export List contained unresolved Catch-all entry',
        nativeStatus: 'Catch-all',
        giggalStatus: 'Deliverable',
        tone: 'good',
        mxHost: 'aspmx.l.google.com',
        trace: ['MX: Google Workspace', 'Catch-all resolved', 'Confirmed Deliverable mailbox'],
        explanation:
          'AeroLeads Export List dumps retain Catch-all contacts. Giggal.ai separates valid catch-all buyers from bounce traps cleanly.',
      },
      {
        id: 'al-2',
        company: 'Nordic Packaging',
        email: 'ex.head@nordic-pack.example',
        sourceHint: 'Aged Valid prospect saved months prior',
        nativeStatus: 'Valid (Green)',
        giggalStatus: 'Undeliverable',
        tone: 'bad',
        mxHost: 'nordic-pack.mail.protection.outlook.com',
        trace: ['MX: Microsoft 365', 'Mailbox disabled after role change', 'Caught before sequence import'],
        explanation:
          'Even green Valid records inside saved aeroleads.com lists age out. Re-verifying at send time prevents surprises.',
      },
      {
        id: 'al-3',
        company: 'Harbor Logistics',
        email: 'billing@harbor-log.example',
        sourceHint: 'Web scrape captured billing inbox',
        nativeStatus: 'Valid (Green)',
        giggalStatus: 'Role-Based',
        tone: 'warn',
        mxHost: 'mail.harbor-log.example',
        trace: ['MX reachable', 'Flag: role_account = true', 'Drop from outbound sales list'],
        explanation:
          'Billing and accounts addresses trigger automated ticket replies and high spam blocks.',
      },
      {
        id: 'al-4',
        company: 'Sierra Biotech',
        email: 'director@sierra-bio.example',
        sourceHint: 'Ambiguous Unknown tag in AeroLeads',
        nativeStatus: 'Unknown',
        giggalStatus: 'Unknown (Refunded)',
        tone: 'muted',
        mxHost: 'mxa.seg-gateway.example',
        trace: ['Server temporary 451 defer', 'Result: Unknown', 'Credit automatically refunded'],
        explanation:
          'Deferred probes refund automatically inside Giggal.ai so credits only cover clear results.',
      },
    ],
  },
}

const TABS: { key: B2bInspectorKey; label: string }[] = [
  { key: 'hub', label: 'All B2B Tools' },
  { key: 'signalhire', label: 'SignalHire' },
  { key: 'skrapp', label: 'Skrapp.io' },
  { key: 'evaboot', label: 'Evaboot' },
  { key: 'contactout', label: 'ContactOut' },
  { key: 'getprospect', label: 'GetProspect' },
  { key: 'rocketreach', label: 'RocketReach' },
  { key: 'wiza', label: 'Wiza' },
  { key: 'aeroleads', label: 'AeroLeads' },
]

export default function B2bLeadCsvInspector({ platform = 'hub' }: { platform?: B2bInspectorKey }) {
  const [activeTab, setActiveTab] = useState<B2bInspectorKey>(platform)
  const sample = SAMPLES[activeTab]
  const [selectedId, setSelectedId] = useState<string>(sample.rows[0].id)

  const handleTabChange = (key: B2bInspectorKey) => {
    setActiveTab(key)
    setSelectedId(SAMPLES[key].rows[0].id)
  }

  const activeRow = sample.rows.find((r) => r.id === selectedId) || sample.rows[0]

  return (
    <div className="rounded-3xl border border-slate-200 bg-white shadow-[0_18px_48px_-20px_rgba(15,23,42,0.14)] overflow-hidden">
      {/* Window Chrome Bar (Pure Light Theme) */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-slate-50 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          </div>
          <span className="text-[11px] font-mono font-bold text-slate-600 ml-1.5">{sample.fileName}</span>
        </div>
        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-100">
          Illustrative CSV Check Preview
        </span>
      </div>

      {/* Platform Switcher Pills */}
      {platform === 'hub' && (
        <div className="flex flex-wrap gap-1.5 px-4 pt-3 pb-2 bg-white border-b border-slate-100">
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => handleTabChange(t.key)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                activeTab === t.key
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      )}

      {/* Sample CSV Rows */}
      <div className="divide-y divide-slate-100">
        {sample.rows.map((row) => {
          const isSelected = row.id === activeRow.id
          return (
            <button
              key={row.id}
              type="button"
              onClick={() => setSelectedId(row.id)}
              className={`w-full text-left px-4 py-3.5 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                isSelected ? 'bg-indigo-50/70' : 'hover:bg-slate-50 bg-white'
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-mono text-xs sm:text-sm font-bold text-slate-900 truncate">
                    {row.email}
                  </span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 border border-slate-200">
                    Tool tag: {row.nativeStatus}
                  </span>
                </div>
                <p className="text-xs text-slate-500 font-medium mt-0.5 truncate">
                  {row.company} | {row.sourceHint}
                </p>
              </div>

              <div className="shrink-0">
                {row.tone === 'good' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <Check className="w-3.5 h-3.5" strokeWidth={3} />
                    {row.giggalStatus}
                  </span>
                )}
                {row.tone === 'bad' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
                    <X className="w-3.5 h-3.5" strokeWidth={3} />
                    {row.giggalStatus}
                  </span>
                )}
                {row.tone === 'warn' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-200">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    {row.giggalStatus}
                  </span>
                )}
                {row.tone === 'muted' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                    <HelpCircle className="w-3.5 h-3.5" />
                    {row.giggalStatus}
                  </span>
                )}
              </div>
            </button>
          )
        })}
      </div>

      {/* Verification Inspection Panel (Pure Light Theme Surface) */}
      <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800">
            <MailCheck className="w-4 h-4 text-indigo-600" />
            Giggal.ai Mailbox Trace ({activeRow.email})
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-600 bg-white px-2.5 py-0.5 rounded-lg border border-slate-200">
            <Server className="w-3 h-3 text-slate-400" />
            MX: {activeRow.mxHost}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {activeRow.trace.map((step, i) => (
            <div
              key={i}
              className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-[11px] font-mono font-semibold text-slate-700"
            >
              {i + 1}. {step}
            </div>
          ))}
        </div>

        <p className="text-xs text-slate-600 leading-relaxed font-medium">{activeRow.explanation}</p>
      </div>
    </div>
  )
}
