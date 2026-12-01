/**
 * WHOIS lookup over RDAP (RFC 9082 query format, RFC 9083 JSON responses).
 *
 * Runs in the browser. The lookup goes from the visitor's browser to
 * rdap.org, which redirects to the registry's own RDAP server. Nothing is sent
 * to a Giggal.ai server and nothing is stored.
 *
 * The parsing functions are pure. No path-alias imports, so this file also
 * runs under plain Node for quick tests.
 */

import { normalizeDomainInput, looksLikeDomain } from './domainInput'

export const RDAP_ORG = 'https://rdap.org/domain/'
export const IANA_BOOTSTRAP = 'https://data.iana.org/rdap/dns.json'
export const LOOKUP_TIMEOUT_MS = 10_000

/* ------------------------------------------------------------------ */
/* EPP status codes                                                    */
/* ------------------------------------------------------------------ */

/**
 * One-line explanations of EPP status codes, written from ICANN's page
 * "EPP Status Codes: What Do They Mean, and Why Should I Know?"
 * https://www.icann.org/resources/pages/epp-status-codes-2014-06-16-en
 */
export const EPP_STATUS_EXPLANATIONS: Record<string, string> = {
  ok: 'The normal status. No changes are pending and no locks are set.',
  active: 'The normal status. No changes are pending and no locks are set.',
  inactive: 'No name servers are set, so the domain does not work in DNS.',
  addPeriod: 'The domain was registered in the last few days. The registrar can still cancel it for a refund.',
  autoRenewPeriod: 'The registry renewed the domain automatically after it expired. A short grace period follows.',
  renewPeriod: 'The registrar renewed the domain recently. A short grace period follows.',
  transferPeriod: 'The domain moved to a new registrar recently. A short grace period follows.',
  clientDeleteProhibited: 'The registrar has locked the domain so it cannot be deleted. This guards against theft.',
  clientHold: 'The registrar has taken the domain out of DNS, so it does not work. This often means a dispute or unpaid renewal.',
  clientRenewProhibited: 'The registrar has blocked renewal. This often happens during a dispute or before deletion.',
  clientTransferProhibited: 'The registrar has locked the domain so it cannot move to another registrar. This guards against theft.',
  clientUpdateProhibited: 'The registrar has locked the domain so its details cannot be changed.',
  serverDeleteProhibited: 'The registry has locked the domain so it cannot be deleted.',
  serverHold: 'The registry has taken the domain out of DNS, so it does not work.',
  serverRenewProhibited: 'The registry has blocked renewal. This often happens during a legal dispute or before deletion.',
  serverTransferProhibited: 'The registry has locked the domain so it cannot move to another registrar.',
  serverUpdateProhibited: 'The registry has locked the domain so its details cannot be changed.',
  pendingCreate: 'A registration request was received and is still being processed.',
  pendingDelete: 'The domain will be deleted within a few days. After that, anyone can register it.',
  pendingRenew: 'A renewal request was received and is still being processed.',
  pendingRestore: 'The registrar asked to bring the domain back from the redemption period. The request is being processed.',
  pendingTransfer: 'A request to move the domain to another registrar is being processed.',
  pendingUpdate: 'A request to change the domain details is being processed.',
  redemptionPeriod: 'The registrar asked to delete the domain. The owner has 30 days to restore it before deletion.',
}

/** RDAP-only status values (RFC 9083 section 10.2.2) that have no EPP twin. */
const RDAP_STATUS_EXPLANATIONS: Record<string, string> = {
  validated: 'The registry has checked some of the registration data.',
  'renew prohibited': 'Renewal is blocked.',
  'update prohibited': 'Changes to the domain are blocked.',
  'transfer prohibited': 'Moving the domain to another registrar is blocked.',
  'delete prohibited': 'Deleting the domain is blocked.',
  proxy: 'The registration uses a proxy service in place of the real holder.',
  private: 'Some registration data is private and not published.',
  removed: 'Some registration data has been removed from this response.',
  obscured: 'Some registration data has been changed or hidden in this response.',
  associated: 'The object is linked to other registry objects.',
  locked: 'The registry has locked the domain against changes.',
}

const EPP_BY_KEY: Record<string, string> = Object.fromEntries(
  Object.keys(EPP_STATUS_EXPLANATIONS).map((code) => [code.toLowerCase(), code]),
)

export interface WhoisStatus {
  /** The value exactly as the registry sent it, for example "client transfer prohibited". */
  raw: string
  /** The EPP code in camelCase when one matches (RFC 8056), for example "clientTransferProhibited". */
  code: string | null
  explanation: string | null
}

/**
 * RDAP sends status values as words with spaces ("client transfer prohibited").
 * RFC 8056 maps them to EPP codes ("clientTransferProhibited"). EPP "ok" is "active" in RDAP.
 */
export function explainStatus(raw: string): WhoisStatus {
  const trimmed = raw.trim()
  const lower = trimmed.toLowerCase()
  if (RDAP_STATUS_EXPLANATIONS[lower]) {
    return { raw: trimmed, code: null, explanation: RDAP_STATUS_EXPLANATIONS[lower] }
  }
  const key = lower.replace(/[\s_-]+/g, '')
  const code = EPP_BY_KEY[key] ?? null
  return { raw: trimmed, code, explanation: code ? EPP_STATUS_EXPLANATIONS[code] : null }
}

/* ------------------------------------------------------------------ */
/* Registries without RDAP                                             */
/* ------------------------------------------------------------------ */

export interface RegistryInfo {
  website: string
  whoisServer: string
}

/**
 * Country-code registries that had no RDAP base URL in the IANA bootstrap file
 * (data.iana.org/rdap/dns.json, published 2026-11-20). Website and WHOIS server
 * copied from each TLD's page in the IANA Root Zone Database on 2026-12-01.
 */
export const NO_RDAP_REGISTRIES: Record<string, RegistryInfo> = {
  io: { website: 'https://www.nic.io/', whoisServer: 'whois.nic.io' },
  co: { website: 'https://www.registry.co/', whoisServer: 'whois.registry.co' },
  de: { website: 'https://www.denic.de/', whoisServer: 'whois.denic.de' },
  eu: { website: 'https://www.eurid.eu/', whoisServer: 'whois.eu' },
  it: { website: 'https://www.nic.it/', whoisServer: 'whois.nic.it' },
  es: { website: 'https://www.nic.es/', whoisServer: 'whois.nic.es' },
  ch: { website: 'https://www.nic.ch/', whoisServer: 'whois.nic.ch' },
  jp: { website: 'https://jprs.jp/', whoisServer: 'whois.jprs.jp' },
  cn: { website: 'https://www.cnnic.cn/', whoisServer: 'whois.cnnic.cn' },
  ru: { website: 'https://cctld.ru/en/', whoisServer: 'whois.tcinet.ru' },
  us: { website: 'https://www.nic.us/', whoisServer: 'whois.nic.us' },
  me: { website: 'https://www.domain.me/', whoisServer: 'whois.nic.me' },
  se: { website: 'https://internetstiftelsen.se/', whoisServer: 'whois.iis.se' },
  at: { website: 'https://www.nic.at/', whoisServer: 'whois.nic.at' },
  be: { website: 'https://www.dnsbelgium.be/', whoisServer: 'whois.dns.be' },
  dk: { website: 'https://punktum.dk/', whoisServer: 'whois.punktum.dk' },
  ie: { website: 'https://www.weare.ie/', whoisServer: 'whois.weare.ie' },
  nz: { website: 'https://www.dnc.org.nz/', whoisServer: 'whois.irs.net.nz' },
  pt: { website: 'https://www.dns.pt/', whoisServer: 'whois.dns.pt' },
  mx: { website: 'https://www.registry.mx/', whoisServer: 'whois.mx' },
}

export function ianaRootDbUrl(tld: string): string {
  return `https://www.iana.org/domains/root/db/${encodeURIComponent(tld)}.html`
}

/* ------------------------------------------------------------------ */
/* Input                                                               */
/* ------------------------------------------------------------------ */

/** Converts an internationalized name to its ASCII (punycode) form when URL is available. */
function toAscii(domain: string): string {
  try {
    return new URL(`http://${domain}`).hostname
  } catch {
    return domain
  }
}

/**
 * Turns what the user typed (a domain, a URL or an email address) into the
 * domain to look up. Returns null when it does not look like a domain.
 */
export function parseLookupInput(input: string): string | null {
  const d = normalizeDomainInput(input).replace(/:\d+$/, '')
  if (!d || !looksLikeDomain(d)) return null
  const ascii = toAscii(d)
  return looksLikeDomain(ascii) ? ascii : null
}

/**
 * Second-level labels that registries use as public suffixes (co.uk, com.au).
 * Registries return a record for these names, so a lookup must not fall back to them.
 */
const PUBLIC_SECOND_LEVEL = new Set([
  'ac', 'co', 'com', 'edu', 'gen', 'go', 'gob', 'gov', 'int', 'ltd', 'me', 'mil', 'ne', 'net', 'nom', 'or', 'org', 'plc', 'sch',
])

/**
 * The parent name to try when a lookup finds nothing, or null when there is
 * no sensible parent. "mail.example.com" gives "example.com". "shop.co.uk"
 * gives null, because "co.uk" is a public suffix, not someone's domain.
 */
export function parentForRetry(domain: string): string | null {
  const labels = domain.split('.')
  if (labels.length <= 2) return null
  const parent = labels.slice(1)
  if (parent.length === 2 && PUBLIC_SECOND_LEVEL.has(parent[0])) return null
  return parent.join('.')
}

export function tldOf(domain: string): string {
  const parts = domain.split('.')
  return parts[parts.length - 1]
}

/* ------------------------------------------------------------------ */
/* RDAP JSON parsing                                                   */
/* ------------------------------------------------------------------ */

/* eslint-disable @typescript-eslint/no-explicit-any */
type Json = any

export interface WhoisContact {
  /** Roles from the response, for example ["registrant"] or ["technical", "administrative"]. */
  roles: string[]
  name: string | null
  organization: string | null
  email: string | null
  phone: string | null
  address: string | null
  country: string | null
  contactUrl: string | null
  /** True when the registry or registrar marked this contact as redacted. */
  redacted: boolean
}

export interface WhoisRegistrar {
  name: string | null
  ianaId: string | null
  url: string | null
  abuseEmail: string | null
  abusePhone: string | null
}

export interface WhoisRecord {
  domain: string
  unicodeName: string | null
  registrar: WhoisRegistrar
  registered: string | null
  expires: string | null
  lastChanged: string | null
  lastTransferred: string | null
  statuses: WhoisStatus[]
  nameservers: string[]
  /** secureDNS.delegationSigned; null when the registry does not say. */
  dnssec: boolean | null
  contacts: WhoisContact[]
  /** Field names listed in the RFC 9537 "redacted" member, for example "Registrant Name". */
  redactedFields: string[]
  /** The registrar's own RDAP URL (links rel="related"), used for thin registries such as .com. */
  registrarRdapUrl: string | null
}

const str = (v: unknown): string | null => (typeof v === 'string' && v.trim() ? v.trim() : null)

/** Reads a jCard (RFC 7095) vcardArray into simple fields. */
export function readVcard(vcardArray: Json): {
  fn: string | null
  org: string | null
  email: string | null
  tel: string | null
  adr: string | null
  country: string | null
  url: string | null
  contactUri: string | null
} {
  const out = { fn: null, org: null, email: null, tel: null, adr: null, country: null, url: null, contactUri: null } as {
    fn: string | null
    org: string | null
    email: string | null
    tel: string | null
    adr: string | null
    country: string | null
    url: string | null
    contactUri: string | null
  }
  const props: Json[] = Array.isArray(vcardArray) && Array.isArray(vcardArray[1]) ? vcardArray[1] : []
  for (const p of props) {
    if (!Array.isArray(p) || p.length < 4) continue
    const [name, params, , value] = p
    switch (String(name).toLowerCase()) {
      case 'fn':
        out.fn = out.fn ?? str(value)
        break
      case 'org':
        out.org = out.org ?? str(Array.isArray(value) ? value.join(', ') : value)
        break
      case 'email':
        out.email = out.email ?? str(value)
        break
      case 'tel':
        out.tel = out.tel ?? str(typeof value === 'string' ? value.replace(/^tel:/i, '') : null)
        break
      case 'url':
        out.url = out.url ?? str(value)
        break
      case 'contact-uri':
        out.contactUri = out.contactUri ?? str(value)
        break
      case 'adr': {
        const cc = params && typeof params.cc === 'string' ? params.cc : null
        out.country = out.country ?? str(cc)
        const label = params && typeof params.label === 'string' ? params.label : null
        if (label) {
          out.adr = out.adr ?? str(label.replace(/\s*\n\s*/g, ', '))
        } else if (Array.isArray(value)) {
          const flat = value
            .flatMap((v: Json) => (Array.isArray(v) ? v : [v]))
            .map((v: Json) => (typeof v === 'string' ? v.trim() : ''))
            .filter(Boolean)
          out.adr = out.adr ?? (flat.length ? flat.join(', ') : null)
        }
        break
      }
    }
  }
  return out
}

/** Walks entities and their nested entities, depth first. */
function walkEntities(entities: Json, visit: (e: Json, parentRoles: string[]) => void, parentRoles: string[] = []) {
  if (!Array.isArray(entities)) return
  for (const e of entities) {
    if (!e || typeof e !== 'object') continue
    visit(e, parentRoles)
    const roles = Array.isArray(e.roles) ? e.roles.map(String) : []
    walkEntities(e.entities, visit, roles)
  }
}

const REDACTION_HINT = /redact|withheld|not disclosed|data protected|gdpr masked|non-public/i

function contactIsRedacted(e: Json, card: ReturnType<typeof readVcard>): boolean {
  const remarks: Json[] = Array.isArray(e.remarks) ? e.remarks : []
  const remarkHit = remarks.some(
    (r) =>
      REDACTION_HINT.test(String(r?.title ?? '')) ||
      (Array.isArray(r?.description) && r.description.some((d: Json) => REDACTION_HINT.test(String(d)))),
  )
  const valueHit = [card.fn, card.org, card.email, card.adr].some((v) => v !== null && REDACTION_HINT.test(v))
  return remarkHit || valueHit
}

function eventDate(events: Json, action: string): string | null {
  if (!Array.isArray(events)) return null
  const hit = events.find((e) => String(e?.eventAction ?? '').toLowerCase() === action)
  return hit ? str(hit.eventDate) : null
}

/** Contacts (registrant, administrative, technical and so on) from one RDAP response. */
export function extractContacts(json: Json): WhoisContact[] {
  const out: WhoisContact[] = []
  walkEntities(json?.entities, (e, parentRoles) => {
    const roles: string[] = Array.isArray(e.roles) ? e.roles.map((r: Json) => String(r).toLowerCase()) : []
    // The registrar and its abuse desk are shown in the registrar card.
    if (roles.includes('registrar')) return
    if (roles.includes('abuse') && parentRoles.includes('registrar')) return
    if (!roles.some((r) => ['registrant', 'administrative', 'technical', 'billing'].includes(r))) return
    const card = readVcard(e.vcardArray)
    out.push({
      roles,
      name: card.fn,
      organization: card.org,
      email: card.email,
      phone: card.tel,
      address: card.adr,
      country: card.country,
      contactUrl: card.contactUri,
      redacted: contactIsRedacted(e, card),
    })
  })
  return out
}

/** Reads the registrar block: name, IANA ID, website and abuse contact. */
export function extractRegistrar(json: Json): WhoisRegistrar {
  const reg: WhoisRegistrar = { name: null, ianaId: null, url: null, abuseEmail: null, abusePhone: null }
  const entities: Json[] = Array.isArray(json?.entities) ? json.entities : []
  const registrar = entities.find((e) => Array.isArray(e?.roles) && e.roles.includes('registrar'))
  if (!registrar) return reg
  const card = readVcard(registrar.vcardArray)
  reg.name = card.fn ?? card.org
  reg.url = card.url ?? card.contactUri
  const ids: Json[] = Array.isArray(registrar.publicIds) ? registrar.publicIds : []
  const iana = ids.find((i) => /iana/i.test(String(i?.type ?? '')))
  reg.ianaId = iana ? str(String(iana.identifier ?? '')) : null
  walkEntities(registrar.entities, (sub) => {
    if (!Array.isArray(sub.roles) || !sub.roles.includes('abuse')) return
    const subCard = readVcard(sub.vcardArray)
    reg.abuseEmail = reg.abuseEmail ?? subCard.email
    reg.abusePhone = reg.abusePhone ?? subCard.tel
  })
  return reg
}

/** Field names from the RFC 9537 "redacted" array. */
export function extractRedactedFields(json: Json): string[] {
  const list: Json[] = Array.isArray(json?.redacted) ? json.redacted : []
  const names = list
    .map((r) => str(r?.name?.description) ?? str(r?.name?.type))
    .filter((n): n is string => n !== null)
  return Array.from(new Set(names))
}

/** The registrar's RDAP URL from links with rel "related" (thin registries such as .com and .net). */
export function extractRegistrarRdapUrl(json: Json): string | null {
  const links: Json[] = Array.isArray(json?.links) ? json.links : []
  const hit = links.find(
    (l) =>
      String(l?.rel ?? '').toLowerCase() === 'related' &&
      typeof l?.href === 'string' &&
      /^https:\/\//i.test(l.href) &&
      (!l.type || /rdap\+json/i.test(String(l.type))) &&
      /\/domain\//i.test(l.href),
  )
  return hit ? hit.href : null
}

/** Parses one RDAP domain response (RFC 9083 section 5.3). */
export function parseRdapDomain(json: Json): WhoisRecord {
  const statuses: WhoisStatus[] = (Array.isArray(json?.status) ? json.status : [])
    .filter((s: Json) => typeof s === 'string' && s.trim())
    .map((s: string) => explainStatus(s))

  const nameservers: string[] = Array.from(
    new Set(
      (Array.isArray(json?.nameservers) ? json.nameservers : [])
        .map((n: Json) => str(n?.ldhName) ?? str(n?.unicodeName))
        .filter((n: string | null): n is string => n !== null)
        .map((n: string) => n.toLowerCase().replace(/\.$/, '')),
    ),
  )

  const signed = json?.secureDNS?.delegationSigned
  return {
    domain: (str(json?.ldhName) ?? '').toLowerCase(),
    unicodeName: str(json?.unicodeName),
    registrar: extractRegistrar(json),
    registered: eventDate(json?.events, 'registration'),
    expires: eventDate(json?.events, 'expiration'),
    lastChanged: eventDate(json?.events, 'last changed'),
    lastTransferred: eventDate(json?.events, 'transfer'),
    statuses,
    nameservers,
    dnssec: typeof signed === 'boolean' ? signed : null,
    contacts: extractContacts(json),
    redactedFields: extractRedactedFields(json),
    registrarRdapUrl: extractRegistrarRdapUrl(json),
  }
}

/**
 * Adds what the registrar's RDAP server returned to the registry record.
 * The registry stays the source for dates, status and name servers. Contacts
 * come from the registrar when the registry has none (thin registries).
 */
export function mergeRegistrarRecord(registry: WhoisRecord, registrarJson: Json): WhoisRecord {
  const fromRegistrar = parseRdapDomain(registrarJson)
  const reg = registry.registrar
  return {
    ...registry,
    registrar: {
      name: reg.name ?? fromRegistrar.registrar.name,
      ianaId: reg.ianaId ?? fromRegistrar.registrar.ianaId,
      url: reg.url ?? fromRegistrar.registrar.url,
      abuseEmail: reg.abuseEmail ?? fromRegistrar.registrar.abuseEmail,
      abusePhone: reg.abusePhone ?? fromRegistrar.registrar.abusePhone,
    },
    contacts: registry.contacts.length ? registry.contacts : fromRegistrar.contacts,
    redactedFields: Array.from(new Set([...registry.redactedFields, ...fromRegistrar.redactedFields])),
  }
}

/* ------------------------------------------------------------------ */
/* Dates                                                               */
/* ------------------------------------------------------------------ */

const DAY_MS = 86_400_000

export interface DomainAge {
  years: number
  days: number
  totalDays: number
}

/** Whole years and remaining days between the registration date and now. */
export function domainAge(registered: string | null, now: Date = new Date()): DomainAge | null {
  if (!registered) return null
  const start = new Date(registered)
  if (Number.isNaN(start.getTime()) || start > now) return null
  let years = now.getUTCFullYear() - start.getUTCFullYear()
  const anniversary = new Date(start)
  anniversary.setUTCFullYear(start.getUTCFullYear() + years)
  if (anniversary > now) {
    years -= 1
    anniversary.setUTCFullYear(start.getUTCFullYear() + years)
  }
  const days = Math.floor((now.getTime() - anniversary.getTime()) / DAY_MS)
  const totalDays = Math.floor((now.getTime() - start.getTime()) / DAY_MS)
  return { years, days, totalDays }
}

/** Days until the expiration date. Negative when the date has passed. */
export function daysUntil(date: string | null, now: Date = new Date()): number | null {
  if (!date) return null
  const t = new Date(date).getTime()
  if (Number.isNaN(t)) return null
  return Math.floor((t - now.getTime()) / DAY_MS)
}

export function formatDate(date: string | null): string | null {
  if (!date) return null
  const d = new Date(date)
  if (Number.isNaN(d.getTime())) return date
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
}

/* ------------------------------------------------------------------ */
/* Network (browser fetch, no Giggal.ai server)                        */
/* ------------------------------------------------------------------ */

export type WhoisOutcome =
  | {
      kind: 'found'
      /** What the user typed, after cleaning. */
      query: string
      /** The domain the record belongs to (differs from query when a subdomain was typed). */
      domain: string
      record: WhoisRecord
      registryUrl: string
      registrarStatus: 'merged' | 'not-needed' | 'failed' | 'none'
      raw: { registry: unknown; registrar?: unknown }
    }
  | { kind: 'not-found'; query: string; domain: string; registryUrl: string | null }
  | { kind: 'no-rdap'; query: string; domain: string; tld: string; registry: RegistryInfo | null; ianaUrl: string }
  | { kind: 'error'; query: string; domain: string; message: string }

async function fetchWithTimeout(url: string, timeoutMs: number): Promise<Response> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    return await fetch(url, {
      headers: { Accept: 'application/rdap+json, application/json' },
      signal: controller.signal,
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
    })
  } finally {
    clearTimeout(timer)
  }
}

async function readJson(res: Response): Promise<Json | null> {
  try {
    return await res.json()
  } catch {
    return null
  }
}

function hostOf(url: string): string {
  try {
    return new URL(url).hostname
  } catch {
    return ''
  }
}

type SingleResult =
  | { kind: 'found'; json: Json; url: string }
  | { kind: 'not-found'; url: string }
  | { kind: 'no-rdap' }
  | { kind: 'error'; message: string }

/** Finds the registry's RDAP base URL in the IANA bootstrap file (RFC 9224). */
let bootstrapCache: Json | null = null
async function bootstrapBase(tld: string): Promise<string | null | 'error'> {
  try {
    if (!bootstrapCache) {
      const res = await fetchWithTimeout(IANA_BOOTSTRAP, LOOKUP_TIMEOUT_MS)
      if (!res.ok) return 'error'
      bootstrapCache = await res.json()
    }
    const services: Json[] = Array.isArray(bootstrapCache?.services) ? bootstrapCache.services : []
    for (const svc of services) {
      if (Array.isArray(svc?.[0]) && svc[0].includes(tld) && Array.isArray(svc[1]) && svc[1].length) {
        const https = svc[1].find((u: Json) => /^https:/i.test(String(u))) ?? svc[1][0]
        return String(https).replace(/\/?$/, '/')
      }
    }
    return null
  } catch {
    return 'error'
  }
}

async function interpret(res: Response, viaRdapOrg: boolean): Promise<SingleResult> {
  const finalUrl = res.url || ''
  if (res.ok) {
    const json = await readJson(res)
    if (json && typeof json === 'object' && (json.objectClassName === 'domain' || json.ldhName)) {
      return { kind: 'found', json, url: finalUrl }
    }
    return { kind: 'error', message: 'The registry answered, but not with a domain record.' }
  }
  if (res.status === 404) {
    // rdap.org answers 404 itself when no registry RDAP service exists for the TLD.
    if (viaRdapOrg && hostOf(finalUrl) === 'rdap.org') {
      const json = await readJson(res)
      const title = String(json?.title ?? '')
      if (!title || /no rdap service/i.test(title)) return { kind: 'no-rdap' }
    }
    return { kind: 'not-found', url: finalUrl }
  }
  if (res.status === 429) {
    return { kind: 'error', message: 'The registry is limiting the number of lookups. Wait a minute and try again.' }
  }
  return { kind: 'error', message: `The registry returned HTTP ${res.status}.` }
}

async function lookupOnce(domain: string): Promise<SingleResult> {
  // 1. rdap.org redirects to the registry's RDAP server.
  try {
    const res = await fetchWithTimeout(`${RDAP_ORG}${encodeURIComponent(domain)}`, LOOKUP_TIMEOUT_MS)
    const out = await interpret(res, true)
    if (out.kind !== 'error') return out
  } catch {
    // Fall through to the IANA bootstrap file.
  }
  // 2. Fallback: find the registry ourselves in the IANA bootstrap file.
  const base = await bootstrapBase(tldOf(domain))
  if (base === null) return { kind: 'no-rdap' }
  if (base === 'error') {
    return { kind: 'error', message: 'The lookup could not reach the registry. Check your connection and try again.' }
  }
  try {
    const res = await fetchWithTimeout(`${base}domain/${encodeURIComponent(domain)}`, LOOKUP_TIMEOUT_MS)
    return await interpret(res, false)
  } catch (err) {
    const aborted = err instanceof Error && err.name === 'AbortError'
    return {
      kind: 'error',
      message: aborted
        ? 'The registry did not answer within 10 seconds. Try again in a minute.'
        : 'The lookup could not reach the registry. Check your connection and try again.',
    }
  }
}

/**
 * Looks up a domain over RDAP. When the name typed is a subdomain that the
 * registry does not know (mail.example.com), it tries the parent name, up to
 * two times, and reports the domain the record belongs to.
 */
export async function lookupWhois(input: string): Promise<WhoisOutcome> {
  const query = parseLookupInput(input)
  if (!query) {
    return { kind: 'error', query: input.trim(), domain: input.trim(), message: 'Enter a domain such as example.com, a URL or an email address.' }
  }

  let candidate = query
  let firstNotFoundUrl: string | null = null
  for (let attempt = 0; attempt < 3; attempt++) {
    const out = await lookupOnce(candidate)
    if (out.kind === 'found') {
      let record = parseRdapDomain(out.json)
      if (!record.domain) record = { ...record, domain: candidate }
      const raw: { registry: unknown; registrar?: unknown } = { registry: out.json }
      let registrarStatus: 'merged' | 'not-needed' | 'failed' | 'none' = 'none'
      if (record.registrarRdapUrl) {
        if (record.contacts.length) {
          registrarStatus = 'not-needed'
        } else {
          try {
            const res = await fetchWithTimeout(record.registrarRdapUrl, LOOKUP_TIMEOUT_MS)
            const json = res.ok ? await readJson(res) : null
            if (json && typeof json === 'object') {
              record = mergeRegistrarRecord(record, json)
              raw.registrar = json
              registrarStatus = 'merged'
            } else {
              registrarStatus = 'failed'
            }
          } catch {
            registrarStatus = 'failed'
          }
        }
      }
      return { kind: 'found', query, domain: record.domain, record, registryUrl: out.url, registrarStatus, raw }
    }
    if (out.kind === 'no-rdap') {
      const tld = tldOf(candidate)
      return { kind: 'no-rdap', query, domain: candidate, tld, registry: NO_RDAP_REGISTRIES[tld] ?? null, ianaUrl: ianaRootDbUrl(tld) }
    }
    if (out.kind === 'error') return { kind: 'error', query, domain: candidate, message: out.message }

    // Not found. Try the parent name when there are more than two labels.
    firstNotFoundUrl = firstNotFoundUrl ?? out.url
    const parent = parentForRetry(candidate)
    if (!parent) break
    candidate = parent
  }
  return { kind: 'not-found', query, domain: query, registryUrl: firstNotFoundUrl }
}
