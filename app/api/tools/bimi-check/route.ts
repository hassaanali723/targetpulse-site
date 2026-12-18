import { NextResponse } from 'next/server'
import { getVisitorIp } from '@/lib/publicVerify'
import { safePublicHttpsFetch } from '@/lib/tools/ssrfGuard'
import { validateBimiUrl, checkBimiSvg, type SvgCheckResult } from '@/lib/tools/bimiGeneratorCore'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export interface BimiAssetAuditResult {
  logoCheck: {
    url: string
    reachable: boolean
    statusCode: number | null
    contentType: string | null
    truncatedOverLimit: boolean
    svgAudit: SvgCheckResult | null
    previewDataUrl: string | null
    error: string | null
  } | null
  certificateCheck: {
    url: string
    reachable: boolean
    statusCode: number | null
    hasPemMarker: boolean
    certTypeHint: 'VMC/CMC PEM' | 'Invalid Format'
    byteLength: number
    error: string | null
  } | null
}

const CACHE_TTL_MS = 10 * 60 * 1000
const MAX_CACHE_ENTRIES = 400
const cache = new Map<string, { at: number; data: BimiAssetAuditResult }>()

const rateLimits = new Map<string, { count: number; resetAt: number }>()

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const entry = rateLimits.get(ip)
  if (!entry || now > entry.resetAt) {
    if (rateLimits.size > 2000) rateLimits.clear()
    rateLimits.set(ip, { count: 1, resetAt: now + 60_000 })
    return true
  }
  if (entry.count >= 25) return false
  entry.count++
  return true
}

export async function POST(req: Request) {
  const visitor = getVisitorIp(req)
  if (!checkRateLimit(visitor)) {
    return NextResponse.json(
      { error: 'Rate limit exceeded. Wait a minute before fetching more BIMI assets.' },
      { status: 429 }
    )
  }

  let logoUrl = ''
  let certificateUrl = ''
  try {
    const body = await req.json()
    logoUrl = String(body?.logoUrl ?? '').trim()
    certificateUrl = String(body?.certificateUrl ?? '').trim()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 })
  }

  if (!logoUrl && !certificateUrl) {
    return NextResponse.json({ error: 'Provide logoUrl or certificateUrl to inspect.' }, { status: 400 })
  }

  const cacheKey = `${logoUrl}|${certificateUrl}`
  const cached = cache.get(cacheKey)
  if (cached && Date.now() - cached.at < CACHE_TTL_MS) {
    return NextResponse.json(cached.data)
  }

  const out: BimiAssetAuditResult = {
    logoCheck: null,
    certificateCheck: null,
  }

  if (logoUrl) {
    const urlCheck = validateBimiUrl(logoUrl, 'svg')
    if (!urlCheck.valid) {
      out.logoCheck = {
        url: logoUrl,
        reachable: false,
        statusCode: null,
        contentType: null,
        truncatedOverLimit: false,
        svgAudit: null,
        previewDataUrl: null,
        error: urlCheck.error || 'Invalid BIMI SVG URL.',
      }
    } else {
      try {
        const res = await safePublicHttpsFetch(logoUrl, { maxBytes: 65_536, timeoutMs: 6000 })
        const okMime = res.contentType.startsWith('image/svg+xml') || res.bodyText.includes('<svg')
        const svgAudit = okMime ? checkBimiSvg(res.bodyText, res.byteLength) : null
        const previewDataUrl =
          res.status === 200 && okMime && !res.truncated && res.byteLength <= 65_536
            ? `data:image/svg+xml;base64,${Buffer.from(res.bodyText, 'utf8').toString('base64')}`
            : null

        out.logoCheck = {
          url: logoUrl,
          reachable: res.status === 200,
          statusCode: res.status,
          contentType: res.contentType || null,
          truncatedOverLimit: res.truncated,
          svgAudit,
          previewDataUrl,
          error: res.status !== 200 ? `Server returned HTTP ${res.status}.` : !okMime ? 'Response does not look like an SVG XML document.' : null,
        }
      } catch (err: unknown) {
        out.logoCheck = {
          url: logoUrl,
          reachable: false,
          statusCode: null,
          contentType: null,
          truncatedOverLimit: false,
          svgAudit: null,
          previewDataUrl: null,
          error: err instanceof Error ? err.message : 'Unable to fetch BIMI SVG asset safely.',
        }
      }
    }
  }

  if (certificateUrl) {
    const pemUrlCheck = validateBimiUrl(certificateUrl, 'pem')
    if (!pemUrlCheck.valid) {
      out.certificateCheck = {
        url: certificateUrl,
        reachable: false,
        statusCode: null,
        hasPemMarker: false,
        certTypeHint: 'Invalid Format',
        byteLength: 0,
        error: pemUrlCheck.error || 'Invalid VMC/CMC PEM URL.',
      }
    } else {
      try {
        const res = await safePublicHttpsFetch(certificateUrl, { maxBytes: 262_144, timeoutMs: 6000 })
        const hasPemMarker = res.bodyText.includes('-----BEGIN CERTIFICATE-----')
        out.certificateCheck = {
          url: certificateUrl,
          reachable: res.status === 200,
          statusCode: res.status,
          hasPemMarker,
          certTypeHint: hasPemMarker ? 'VMC/CMC PEM' : 'Invalid Format',
          byteLength: res.byteLength,
          error:
            res.status !== 200
              ? `Server returned HTTP ${res.status}.`
              : !hasPemMarker
                ? 'File does not contain a PEM certificate header.'
                : null,
        }
      } catch (err: unknown) {
        out.certificateCheck = {
          url: certificateUrl,
          reachable: false,
          statusCode: null,
          hasPemMarker: false,
          certTypeHint: 'Invalid Format',
          byteLength: 0,
          error: err instanceof Error ? err.message : 'Unable to fetch BIMI certificate file safely.',
        }
      }
    }
  }

  if (cache.size >= MAX_CACHE_ENTRIES) {
    const firstKey = cache.keys().next().value
    if (firstKey) cache.delete(firstKey)
  }
  cache.set(cacheKey, { at: Date.now(), data: out })
  return NextResponse.json(out)
}
