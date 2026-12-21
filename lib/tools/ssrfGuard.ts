import dns from 'node:dns/promises'
import { isValidIpv4, isValidIpv6, checkIpv4Bogon } from '@/lib/tools/ipReputationPure'

/**
 * Strict bogon check covering full IPv4 and IPv6 ranges (including full ULA fc00::/7,
 * link-local fe80::/10, and IPv4-mapped ::ffff:x.x.x.x addresses).
 */
export function isPrivateOrBogonAddress(addr: string): boolean {
  const clean = addr.trim().toLowerCase()
  if (isValidIpv4(clean)) {
    return checkIpv4Bogon(clean).isBogon
  }

  // Strip scope ID if present
  const noZone = clean.split('%')[0]
  if (noZone.startsWith('::ffff:')) {
    const mappedV4 = noZone.slice('::ffff:'.length)
    if (isValidIpv4(mappedV4)) {
      return checkIpv4Bogon(mappedV4).isBogon
    }
    return true
  }

  if (!isValidIpv6(noZone)) return true

  if (
    noZone === '::' ||
    noZone === '::1' ||
    noZone === '0:0:0:0:0:0:0:0' ||
    noZone === '0:0:0:0:0:0:0:1'
  ) {
    return true
  }

  // fc00::/7 (all fc.. and fd.. Unique Local Addresses)
  if (/^(fc|fd)[0-9a-f]{2}:/i.test(noZone)) return true
  // fe80::/10 (fe80..febf link-local)
  if (/^fe[89ab][0-9a-f]:/i.test(noZone)) return true
  // ff00::/8 multicast, 2001:db8::/32 documentation
  if (/^ff/i.test(noZone) || /^2001:0?db8:/i.test(noZone)) return true

  return false
}

export interface SafeFetchOptions {
  maxBytes: number
  timeoutMs?: number
  maxRedirects?: number
}

export interface SafeFetchResult {
  finalUrl: string
  status: number
  contentType: string
  bodyText: string
  byteLength: number
  truncated: boolean
}

/**
 * Fetches an external HTTPS resource with pre-flight DNS SSRF validation,
 * manual redirect hop checks, streaming byte cutoff, and strict port 443 enforcement.
 */
export async function safePublicHttpsFetch(
  rawUrl: string,
  opts: SafeFetchOptions
): Promise<SafeFetchResult> {
  const timeoutMs = opts.timeoutMs ?? 6000
  const maxRedirects = opts.maxRedirects ?? 2
  let currentUrl = rawUrl.trim()

  for (let hop = 0; hop <= maxRedirects; hop++) {
    let parsed: URL
    try {
      parsed = new URL(currentUrl)
    } catch {
      throw new Error('Malformed URL.')
    }

    if (parsed.protocol !== 'https:') {
      throw new Error('Only HTTPS URLs are permitted.')
    }
    if (parsed.username || parsed.password) {
      throw new Error('Embedded URL credentials are not permitted.')
    }
    if (parsed.port && parsed.port !== '443') {
      throw new Error('Non-standard TCP ports are not permitted.')
    }
    const hostname = parsed.hostname.toLowerCase()
    if (!hostname || hostname === 'localhost' || hostname.endsWith('.local') || hostname.endsWith('.internal')) {
      throw new Error('Local and internal hostnames are blocked.')
    }
    if (isValidIpv4(hostname) || isValidIpv6(hostname)) {
      throw new Error('Direct IP literals are not permitted for BIMI assets.')
    }

    // Resolve all A and AAAA addresses before connecting
    const records = await dns.lookup(hostname, { all: true }).catch(() => [])
    if (!records.length) {
      throw new Error(`Hostname ${hostname} failed DNS resolution.`)
    }
    for (const rec of records) {
      if (isPrivateOrBogonAddress(rec.address)) {
        throw new Error(`Destination ${hostname} resolved to a non-public IP address.`)
      }
    }

    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), timeoutMs)
    let res: Response
    try {
      res = await fetch(parsed.toString(), {
        method: 'GET',
        redirect: 'manual',
        signal: controller.signal,
        headers: {
          'User-Agent': 'Giggal-BIMI-Inspector/1.0 (+https://giggal.ai/bimi-checker)',
          Accept: 'image/svg+xml, application/x-pem-file, text/plain, */*',
        },
      })
    } finally {
      clearTimeout(timer)
    }

    if (res.status >= 300 && res.status < 400) {
      const location = res.headers.get('location')
      if (!location) {
        throw new Error(`HTTP ${res.status} redirect missing Location header.`)
      }
      if (hop === maxRedirects) {
        throw new Error('Exceeded maximum HTTPS redirect hops.')
      }
      currentUrl = new URL(location, parsed).toString()
      continue
    }

    const contentType = (res.headers.get('content-type') || '').toLowerCase()
    const reader = res.body?.getReader()
    const chunks: Uint8Array[] = []
    let totalBytes = 0
    let truncated = false

    if (reader) {
      try {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          if (value) {
            totalBytes += value.byteLength
            if (totalBytes > opts.maxBytes) {
              truncated = true
              await reader.cancel()
              break
            }
            chunks.push(value)
          }
        }
      } finally {
        reader.releaseLock()
      }
    }

    const combined = new Uint8Array(chunks.reduce((acc, c) => acc + c.byteLength, 0))
    let offset = 0
    for (const chunk of chunks) {
      combined.set(chunk, offset)
      offset += chunk.byteLength
    }
    const bodyText = new TextDecoder('utf-8', { fatal: false }).decode(combined)

    return {
      finalUrl: parsed.toString(),
      status: res.status,
      contentType,
      bodyText,
      byteLength: totalBytes,
      truncated,
    }
  }

  throw new Error('Exceeded maximum redirect limit.')
}
