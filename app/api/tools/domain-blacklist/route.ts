import { NextResponse } from 'next/server'
import dns from 'node:dns'
import { getVisitorIp } from '@/lib/publicVerify'
import {
  DNSBL_ZONES,
  checkIpv4Bogon,
  formatDnsblQuery,
  decodeDnsblResponse,
  assessFcrdns,
  calculateReputationScore,
  type DnsblResultItem,
} from '@/lib/tools/ipReputationPure'
import {
  RHSBL_ZONES,
  normalizeDomainBlacklistInput,
  decodeRhsblResponse,
  type RhsblResultItem,
  type MxBlacklistHostResult,
  type MxIpScanResult,
  type DomainBlacklistAnalysis,
} from '@/lib/tools/domainBlacklistPure'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const CACHE_TTL_MS = 10 * 60 * 1000
const MAX_CACHE_ENTRIES = 500
const cache = new Map<string, { at: number; data: DomainBlacklistAnalysis }>()

const rateLimits = new Map<string, { count: number; resetAt: number }>()
const RATE_LIMIT_WINDOW_MS = 60 * 1000
const RATE_LIMIT_MAX = 25

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const entry = rateLimits.get(ip)
  if (!entry || now > entry.resetAt) {
    if (rateLimits.size > 2000) rateLimits.clear()
    rateLimits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS })
    return true
  }
  if (entry.count >= RATE_LIMIT_MAX) return false
  entry.count++
  return true
}

function setBoundedCache(key: string, data: DomainBlacklistAnalysis) {
  if (cache.size >= MAX_CACHE_ENTRIES) {
    const firstKey = cache.keys().next().value
    if (firstKey) cache.delete(firstKey)
  }
  cache.set(key, { at: Date.now(), data })
}

type ResolveDnsResult =
  | { kind: 'answered'; addrs: string[] }
  | { kind: 'nxdomain' }
  | { kind: 'error' }

async function resolve4WithStatus(query: string, timeoutMs = 3000): Promise<ResolveDnsResult> {
  try {
    const addrs = await Promise.race([
      dns.promises.resolve4(query),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(Object.assign(new Error('DNS timeout'), { code: 'ETIMEDOUT' })), timeoutMs)
      ),
    ])
    return addrs.length > 0 ? { kind: 'answered', addrs } : { kind: 'nxdomain' }
  } catch (err: unknown) {
    const code = (err as { code?: string })?.code
    if (code === 'ENOTFOUND' || code === 'ENODATA') {
      return { kind: 'nxdomain' }
    }
    return { kind: 'error' }
  }
}

export async function POST(req: Request) {
  const visitor = getVisitorIp(req)
  if (!checkRateLimit(visitor)) {
    return NextResponse.json(
      { error: 'Rate limit exceeded. Please wait a minute before scanning another domain.' },
      { status: 429 }
    )
  }

  let rawTarget = ''
  try {
    const body = await req.json()
    rawTarget = String(body?.domain ?? body?.target ?? '').trim()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 })
  }

  const normalized = normalizeDomainBlacklistInput(rawTarget)
  if (!normalized.valid) {
    return NextResponse.json(
      { error: normalized.error, isRawIp: normalized.isRawIp },
      { status: 400 }
    )
  }

  const domain = normalized.domain
  const cached = cache.get(domain)
  if (cached && Date.now() - cached.at < CACHE_TTL_MS) {
    return NextResponse.json(cached.data)
  }

  // 1. Scan Domain RHSBL Zones
  const rhsblResults: RhsblResultItem[] = await Promise.all(
    RHSBL_ZONES.map(async (zone) => {
      const res = await resolve4WithStatus(`${domain}.${zone.zone}`)
      if (res.kind === 'error') {
        return {
          id: zone.id,
          zone: zone.zone,
          name: zone.name,
          status: 'unverified',
          responseCode: null,
          explanation: 'Lookup timed out or could not reach zone resolver.',
          delistUrl: zone.delistUrl,
        }
      }
      const code = res.kind === 'answered' ? res.addrs[0] : null
      const decoded = decodeRhsblResponse(zone.id, code)
      return {
        id: zone.id,
        zone: zone.zone,
        name: zone.name,
        status: decoded.status,
        responseCode: code,
        explanation: decoded.explanation,
        delistUrl: zone.delistUrl,
      }
    })
  )
  const rhsblListedCount = rhsblResults.filter((r) => r.status === 'listed').length

  // 2. Resolve MX records (cap <= 5 hosts) -> A IPv4 records -> filter bogon -> cap <= 5 unique IPs
  const rawMx = await dns.promises.resolveMx(domain).catch(() => [])
  const sortedMx = rawMx
    .filter((m) => m.exchange && m.exchange !== '.')
    .sort((a, b) => a.priority - b.priority)
    .slice(0, 5)

  const ipToMxHosts = new Map<string, string[]>()
  const mxHosts: MxBlacklistHostResult[] = await Promise.all(
    sortedMx.map(async (m) => {
      const exchange = m.exchange.toLowerCase().replace(/\.$/, '')
      const v4List = await dns.promises.resolve4(exchange).catch(() => [])
      let bogonFiltered = false
      const publicIps: string[] = []
      for (const ip of v4List) {
        if (checkIpv4Bogon(ip).isBogon) {
          bogonFiltered = true
        } else {
          publicIps.push(ip)
          const existing = ipToMxHosts.get(ip) || []
          if (!existing.includes(exchange)) existing.push(exchange)
          ipToMxHosts.set(ip, existing)
        }
      }
      return {
        preference: m.priority,
        exchange,
        ipv4s: publicIps,
        bogonFiltered,
      }
    })
  )

  const uniqueIps = Array.from(ipToMxHosts.keys()).slice(0, 5)

  // 3. Scan each unique MX IP across DNSBL_ZONES + FCrDNS
  const mxIpScans: MxIpScanResult[] = await Promise.all(
    uniqueIps.map(async (ip) => {
      const ptrRecords = await dns.promises.reverse(ip).catch(() => [])
      const forwardIpsMap: Record<string, string[]> = {}
      await Promise.all(
        ptrRecords.slice(0, 3).map(async (host) => {
          const v4 = await dns.promises.resolve4(host).catch(() => [])
          forwardIpsMap[host] = v4
        })
      )
      const fcrdns = assessFcrdns(ip, ptrRecords, forwardIpsMap)

      const dnsblResults: DnsblResultItem[] = await Promise.all(
        DNSBL_ZONES.map(async (zoneCfg) => {
          const queryHost = formatDnsblQuery(ip, zoneCfg.zone)
          const res = await resolve4WithStatus(queryHost)
          if (res.kind === 'nxdomain') {
            return {
              id: zoneCfg.id,
              name: zoneCfg.name,
              zone: zoneCfg.zone,
              category: zoneCfg.category,
              status: 'clean',
              responseCode: null,
              subList: null,
              explanation: 'Not listed in this DNSBL database (NXDOMAIN).',
              delistUrl: zoneCfg.delistUrl,
            }
          }
          if (res.kind === 'error') {
            return {
              id: zoneCfg.id,
              name: zoneCfg.name,
              zone: zoneCfg.zone,
              category: zoneCfg.category,
              status: 'unverified',
              responseCode: null,
              subList: null,
              explanation: 'Query timed out or could not be resolved.',
              delistUrl: zoneCfg.delistUrl,
            }
          }
          const decoded = decodeDnsblResponse(zoneCfg.id, res.addrs)
          return {
            id: zoneCfg.id,
            name: zoneCfg.name,
            zone: zoneCfg.zone,
            category: zoneCfg.category,
            status: decoded.status,
            responseCode: res.addrs[0] || null,
            subList: decoded.subList,
            explanation: decoded.explanation,
            delistUrl: zoneCfg.delistUrl,
          }
        })
      )

      const { score } = calculateReputationScore(false, fcrdns.isValid, dnsblResults)
      const listedCount = dnsblResults.filter((r) => r.status === 'listed').length
      return {
        ip,
        mxHosts: ipToMxHosts.get(ip) || [],
        fcrdns,
        dnsblResults,
        listedCount,
        score,
      }
    })
  )

  const mxIpListedCount = mxIpScans.reduce((acc, s) => acc + s.listedCount, 0)
  const lowestMxScore = mxIpScans.length > 0 ? Math.min(...mxIpScans.map((s) => s.score)) : 90
  const rhsblPenalty = rhsblListedCount * 35
  const overallScore = Math.max(0, Math.min(100, lowestMxScore - rhsblPenalty))

  let overallStatus: DomainBlacklistAnalysis['overallStatus'] = 'clean'
  if (rhsblListedCount > 0 || mxIpListedCount > 0) {
    overallStatus = 'listed'
  } else if (rhsblResults.some((r) => r.status === 'unverified') || mxHosts.length === 0) {
    overallStatus = 'warning'
  }

  const analysis: DomainBlacklistAnalysis = {
    input: rawTarget,
    domain,
    rhsblResults,
    rhsblListedCount,
    mxHosts,
    mxIpScans,
    mxIpListedCount,
    overallScore,
    overallStatus,
  }

  setBoundedCache(domain, analysis)
  return NextResponse.json(analysis)
}
