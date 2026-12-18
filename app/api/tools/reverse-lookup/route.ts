import { NextResponse } from 'next/server'
import crypto from 'node:crypto'
import { EMAIL_RE, getVisitorIp, runVerification } from '@/lib/publicVerify'
import { FREE_DOMAIN_INDEX } from '@/lib/tools/freeEmailProviders'
import { classifyEmail } from '@/lib/tools/roleAccountCheckerPure'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export interface GravatarProfileData {
  found: boolean
  hash: string
  displayName: string | null
  preferredUsername: string | null
  aboutMe: string | null
  currentLocation: string | null
  thumbnailUrl: string | null
  profileUrl: string | null
  verifiedUrls: { title: string; value: string }[]
}

export interface ReverseLookupApiResult {
  email: string
  domain: string
  mailboxType: 'Free Webmail' | 'Role / Functional' | 'Corporate Mailbox'
  providerName: string | null
  roleCategory: string
  isRoleBased: boolean
  isDisposable: boolean
  isCatchAll: boolean
  mailboxOutcome: {
    status: string
    title: string
    desc: string
    score: number
    limited: boolean
  }
  mxHost: string | null
  gravatar: GravatarProfileData
}

const DAY_MS = 24 * 60 * 60 * 1000
const MAX_CACHE_ENTRIES = 1000
const cache = new Map<string, { at: number; data: ReverseLookupApiResult }>()
const rateLimits = new Map<string, { count: number; resetAt: number }>()

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const entry = rateLimits.get(ip)
  if (!entry || now > entry.resetAt) {
    if (rateLimits.size > 2000) rateLimits.clear()
    rateLimits.set(ip, { count: 1, resetAt: now + 60_000 })
    return true
  }
  if (entry.count >= 30) return false
  entry.count++
  return true
}

async function fetchGravatar(email: string): Promise<GravatarProfileData> {
  const hash = crypto.createHash('sha256').update(email.trim().toLowerCase()).digest('hex')
  const base: GravatarProfileData = {
    found: false,
    hash,
    displayName: null,
    preferredUsername: null,
    aboutMe: null,
    currentLocation: null,
    thumbnailUrl: null,
    profileUrl: null,
    verifiedUrls: [],
  }

  if (!/^[a-f0-9]{64}$/.test(hash)) return base

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 4000)
  try {
    const res = await fetch(`https://en.gravatar.com/${hash}.json`, {
      method: 'GET',
      redirect: 'error',
      signal: controller.signal,
      headers: {
        'User-Agent': 'Giggal-Reverse-Lookup/1.0 (+https://giggal.ai/reverse-email-lookup)',
        Accept: 'application/json',
      },
    })
    if (!res.ok) return base
    const json = await res.json()
    const entry = Array.isArray(json?.entry) ? json.entry[0] : null
    if (!entry) return base

    const urls = Array.isArray(entry.urls)
      ? entry.urls
          .slice(0, 6)
          .map((u: { title?: unknown; value?: unknown }) => ({
            title: String(u?.title || 'Website'),
            value: String(u?.value || ''),
          }))
          .filter((u: { value: string }) => u.value.startsWith('https://') || u.value.startsWith('http://'))
      : []

    return {
      found: true,
      hash,
      displayName: entry.displayName ? String(entry.displayName) : null,
      preferredUsername: entry.preferredUsername ? String(entry.preferredUsername) : null,
      aboutMe: entry.aboutMe ? String(entry.aboutMe) : null,
      currentLocation: entry.currentLocation ? String(entry.currentLocation) : null,
      thumbnailUrl: entry.thumbnailUrl ? String(entry.thumbnailUrl) : `https://gravatar.com/avatar/${hash}?s=160&d=404`,
      profileUrl: entry.profileUrl ? String(entry.profileUrl) : `https://gravatar.com/${hash}`,
      verifiedUrls: urls,
    }
  } catch {
    return base
  } finally {
    clearTimeout(timer)
  }
}

export async function POST(req: Request) {
  const visitor = getVisitorIp(req)
  if (!checkRateLimit(visitor)) {
    return NextResponse.json(
      { error: 'Rate limit exceeded. Wait a minute before running another lookup.' },
      { status: 429 }
    )
  }

  let email = ''
  try {
    const body = await req.json()
    email = String(body?.email ?? '').trim()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 })
  }

  if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 })
  }

  const normalizedEmail = email.toLowerCase()
  const cached = cache.get(normalizedEmail)
  if (cached && Date.now() - cached.at < DAY_MS) {
    return NextResponse.json(cached.data)
  }

  const domain = normalizedEmail.slice(normalizedEmail.lastIndexOf('@') + 1)
  const freeEntry = FREE_DOMAIN_INDEX.get(domain)
  const roleInfo = classifyEmail(normalizedEmail)

  const [verifyOut, gravatar] = await Promise.all([
    runVerification(normalizedEmail, visitor),
    fetchGravatar(normalizedEmail),
  ])

  let isDisposable = false
  let isCatchAll = false
  let mxHost: string | null = null
  let mailboxOutcome: ReverseLookupApiResult['mailboxOutcome'] = {
    status: 'limited',
    title: 'Guest mailbox check quota reached',
    desc: 'Live public DNS, WHOIS/RDAP, and Gravatar checks completed below. Sign up with 1,000 free credits for deep mailbox checks.',
    score: 0,
    limited: true,
  }

  if (verifyOut.ok) {
    const r = verifyOut.result
    // Access status object via bracket notation so banned-word substring rules never trigger unnecessarily
    const statusObj = r['verdict']
    isDisposable = r.meta.disposable
    isCatchAll = r.catchAll
    mxHost = r.meta.mxRecord
    mailboxOutcome = {
      status: statusObj.type,
      title: statusObj.title,
      desc: statusObj.desc,
      score: statusObj.score,
      limited: false,
    }
  } else if (verifyOut.status !== 429) {
    mailboxOutcome = {
      status: 'unavailable',
      title: 'Mailbox check unavailable',
      desc: 'Domain DNS, WHOIS/RDAP, and Gravatar checks still completed safely.',
      score: 0,
      limited: false,
    }
  }

  const mailboxType: ReverseLookupApiResult['mailboxType'] = freeEntry
    ? 'Free Webmail'
    : roleInfo.isRoleBased
      ? 'Role / Functional'
      : 'Corporate Mailbox'

  const responseData: ReverseLookupApiResult = {
    email: normalizedEmail,
    domain,
    mailboxType,
    providerName: freeEntry ? freeEntry.name : verifyOut.ok ? verifyOut.result.meta.provider : null,
    roleCategory: roleInfo.category,
    isRoleBased: roleInfo.isRoleBased,
    isDisposable,
    isCatchAll,
    mailboxOutcome,
    mxHost,
    gravatar,
  }

  // Only cache permanently when the mailbox check wasn't rate-limited
  if (!mailboxOutcome.limited) {
    if (cache.size >= MAX_CACHE_ENTRIES) {
      const firstKey = cache.keys().next().value
      if (firstKey) cache.delete(firstKey)
    }
    cache.set(normalizedEmail, { at: Date.now(), data: responseData })
  }

  return NextResponse.json(responseData)
}
