import { isValidIpv4, isValidIpv6, type DnsblResultItem, type FcrdnsAssessment } from '@/lib/tools/ipReputationPure'

export interface RhsblZoneConfig {
  id: string
  zone: string
  name: string
  delistUrl: string
  description: string
}

export interface RhsblResultItem {
  id: string
  zone: string
  name: string
  status: 'clean' | 'listed' | 'unverified' | 'error'
  responseCode: string | null
  explanation: string
  delistUrl: string
}

export interface MxBlacklistHostResult {
  preference: number
  exchange: string
  ipv4s: string[]
  bogonFiltered: boolean
}

export interface MxIpScanResult {
  ip: string
  mxHosts: string[]
  fcrdns: FcrdnsAssessment
  dnsblResults: DnsblResultItem[]
  listedCount: number
  score: number
}

export interface DomainBlacklistAnalysis {
  input: string
  domain: string
  rhsblResults: RhsblResultItem[]
  rhsblListedCount: number
  mxHosts: MxBlacklistHostResult[]
  mxIpScans: MxIpScanResult[]
  mxIpListedCount: number
  overallScore: number
  overallStatus: 'clean' | 'warning' | 'listed'
}

export const RHSBL_ZONES: RhsblZoneConfig[] = [
  {
    id: 'spamhaus-dbl',
    zone: 'dbl.spamhaus.org',
    name: 'Spamhaus DBL',
    delistUrl: 'https://check.spamhaus.org/',
    description: 'Authoritative domain blocklist tracking spam, phishing, malware, and abused redirector domains.',
  },
  {
    id: 'surbl-multi',
    zone: 'multi.surbl.org',
    name: 'SURBL Multi',
    delistUrl: 'https://www.surbl.org/surbl-analysis',
    description: 'URI and sender domain blocklist indexing domains referenced in unsolicited bulk email.',
  },
  {
    id: 'uribl-multi',
    zone: 'multi.uribl.com',
    name: 'URIBL Multi',
    delistUrl: 'https://lookup.uribl.com/',
    description: 'Real-time domain blocklist used by SpamAssassin and enterprise anti-spam appliances.',
  },
  {
    id: 'sem-uri',
    zone: 'uribl.spameatingmonkey.net',
    name: 'SEM-URI',
    delistUrl: 'https://spameatingmonkey.com/lookup',
    description: 'SpamEatingMonkey domain blacklist tracking high-velocity phishing and spam links.',
  },
  {
    id: 'sem-fresh',
    zone: 'fresh.spameatingmonkey.net',
    name: 'SEM-FRESH',
    delistUrl: 'https://spameatingmonkey.com/lists',
    description: 'Flags newly registered domains (first 5 days) commonly abused in cold outreach and phishing.',
  },
]

export function normalizeDomainBlacklistInput(raw: string): {
  valid: boolean
  domain: string
  isRawIp: boolean
  error?: string
} {
  let clean = raw.trim().toLowerCase()
  if (!clean) {
    return { valid: false, domain: '', isRawIp: false, error: 'Please enter a domain name or email address.' }
  }

  if (clean.includes('@')) {
    clean = clean.slice(clean.lastIndexOf('@') + 1).trim()
  }

  clean = clean.replace(/^(https?:\/\/)?/i, '').split('/')[0].split('?')[0].split(':')[0].replace(/\.$/, '')

  if (isValidIpv4(clean) || isValidIpv6(clean)) {
    return {
      valid: false,
      domain: clean,
      isRawIp: true,
      error: 'Raw IP addresses belong on our IP Reputation Checker. Enter a domain or email address here.',
    }
  }

  if (clean.length > 253) {
    return { valid: false, domain: '', isRawIp: false, error: 'Domain exceeds maximum 253-character DNS limit.' }
  }

  let asciiHost = ''
  try {
    asciiHost = new URL(`http://${clean}`).hostname.toLowerCase()
  } catch {
    return { valid: false, domain: '', isRawIp: false, error: 'Invalid domain name format.' }
  }

  const labelRe = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/
  if (!labelRe.test(asciiHost)) {
    return { valid: false, domain: '', isRawIp: false, error: 'Please enter a valid domain such as example.com.' }
  }

  return { valid: true, domain: asciiHost, isRawIp: false }
}

export function decodeRhsblResponse(
  zoneId: string,
  code: string | null
): { status: RhsblResultItem['status']; explanation: string } {
  if (!code) {
    return { status: 'clean', explanation: 'Not listed on this domain blocklist.' }
  }

  // Open resolver / rate policy refusals must never pretend Clean or Listed
  if (code.startsWith('127.255.255.') || ((zoneId === 'uribl-multi' || zoneId === 'surbl-multi') && code === '127.0.0.1')) {
    return {
      status: 'unverified',
      explanation: `Resolver query policy returned (${code}). Direct lookup recommended at the operator portal.`,
    }
  }

  if (zoneId === 'spamhaus-dbl') {
    const map: Record<string, string> = {
      '127.0.1.2': 'Spamhaus DBL Spam Domain (127.0.1.2)',
      '127.0.1.4': 'Spamhaus DBL Phishing Domain (127.0.1.4)',
      '127.0.1.5': 'Spamhaus DBL Malware Domain (127.0.1.5)',
      '127.0.1.6': 'Spamhaus DBL Botnet C&C Domain (127.0.1.6)',
      '127.0.1.102': 'Spamhaus DBL Abused Legit Spam (127.0.1.102)',
      '127.0.1.103': 'Spamhaus DBL Abused Spammed Redirector (127.0.1.103)',
      '127.0.1.104': 'Spamhaus DBL Abused Legit Phish (127.0.1.104)',
      '127.0.1.105': 'Spamhaus DBL Abused Legit Malware (127.0.1.105)',
      '127.0.1.106': 'Spamhaus DBL Abused Legit Botnet (127.0.1.106)',
    }
    return {
      status: 'listed',
      explanation: map[code] || `Listed on Spamhaus DBL (${code}).`,
    }
  }

  return {
    status: 'listed',
    explanation: `Listed on ${zoneId} (${code}). Review domain reputation and request delisting.`,
  }
}
