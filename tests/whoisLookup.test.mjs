// Tests for lib/tools/whoisLookupCore.ts.
// Run: node --test tests/whoisLookup.test.mjs
// The parsing tests use live RDAP JSON fetched from rdap.org at run time, so
// they need a network connection. Values that change over time (dates, name
// servers) are checked for shape, not exact content, except for example.com.
import test from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'

// The core imports './domainInput' without an extension (Next.js style).
registerHooks({
  resolve(specifier, context, next) {
    try {
      return next(specifier, context)
    } catch (err) {
      if (specifier.startsWith('.') && !/\.[a-z]+$/i.test(specifier)) return next(`${specifier}.ts`, context)
      throw err
    }
  },
})

const core = await import('../lib/tools/whoisLookupCore.ts')

// rdap.org sits behind Cloudflare and can answer 403 to Node's fetch, so the
// tests find the registry in the IANA bootstrap file (RFC 9224), which is the
// same fallback path the tool uses.
let bootstrap = null
async function rdap(domain) {
  bootstrap = bootstrap ?? (await (await fetch(core.IANA_BOOTSTRAP)).json())
  const tld = core.tldOf(domain)
  const svc = bootstrap.services.find((s) => s[0].includes(tld))
  const base = svc[1][0].replace(/\/?$/, '/')
  const res = await fetch(`${base}domain/${domain}`, { headers: { Accept: 'application/rdap+json' } })
  return { status: res.status, url: res.url, json: res.status === 200 ? await res.json() : null }
}

test('cleans what the user types', () => {
  assert.equal(core.parseLookupInput('https://www.Example.com/about'), 'example.com')
  assert.equal(core.parseLookupInput('anna@Google.com'), 'google.com')
  assert.equal(core.parseLookupInput('münchen.de'), 'xn--mnchen-3ya.de')
  assert.equal(core.parseLookupInput('not a domain'), null)
})

test('falls back to the parent name, never to a public suffix', () => {
  assert.equal(core.parentForRetry('mail.google.com'), 'google.com')
  assert.equal(core.parentForRetry('shop.co.uk'), null)
  assert.equal(core.parentForRetry('google.com'), null)
})

test('maps RDAP status words to EPP codes (RFC 8056)', () => {
  assert.equal(core.explainStatus('client transfer prohibited').code, 'clientTransferProhibited')
  assert.equal(core.explainStatus('server hold').code, 'serverHold')
  assert.equal(core.explainStatus('redemption period').code, 'redemptionPeriod')
  assert.equal(core.explainStatus('pending delete').code, 'pendingDelete')
  assert.equal(core.explainStatus('active').code, 'active')
  assert.ok(core.explainStatus('client delete prohibited').explanation)
})

test('computes domain age and days to expiry', () => {
  const now = new Date('2026-12-01T12:00:00Z')
  assert.deepEqual(core.domainAge('1995-08-14T04:00:00Z', now), { years: 31, days: 109, totalDays: 11432 })
  assert.equal(core.daysUntil('2027-08-13T04:00:00Z', now), 254)
  assert.ok(core.daysUntil('2026-11-01T00:00:00Z', now) < 0)
})

test('parses example.com from Verisign', async () => {
  const { status, json } = await rdap('example.com')
  assert.equal(status, 200)
  const r = core.parseRdapDomain(json)
  assert.equal(r.domain, 'example.com')
  assert.equal(r.registrar.ianaId, '376')
  assert.equal(r.registered, '1995-08-14T04:00:00Z')
  assert.equal(r.dnssec, true)
  assert.ok(r.nameservers.length >= 2)
  assert.ok(r.statuses.every((s) => s.code && s.explanation))
})

test('parses google.com and merges the registrar RDAP record', async () => {
  const { json } = await rdap('google.com')
  const r = core.parseRdapDomain(json)
  assert.equal(r.registrar.name, 'MarkMonitor Inc.')
  assert.equal(r.registrar.ianaId, '292')
  assert.equal(r.contacts.length, 0)
  assert.match(r.registrarRdapUrl, /^https:\/\/rdap\.markmonitor\.com\//)
  const registrar = await (await fetch(r.registrarRdapUrl)).json()
  const merged = core.mergeRegistrarRecord(r, registrar)
  assert.ok(merged.contacts.length >= 1)
  assert.ok(merged.contacts.every((c) => c.redacted))
  assert.ok(merged.redactedFields.length > 0)
})

test('parses anthropic.ai from Identity Digital', async () => {
  const { status, url, json } = await rdap('anthropic.ai')
  assert.equal(status, 200)
  assert.match(url, /identitydigital/)
  const r = core.parseRdapDomain(json)
  assert.equal(r.domain, 'anthropic.ai')
  assert.ok(r.registrar.name)
  assert.ok(r.registered && r.expires)
  assert.ok(r.contacts.length >= 1)
})

test('reports a registry 404 as not found', async () => {
  const out = await core.lookupWhois('thisdomaindoesnotexist-giggal-test-12345.com')
  assert.equal(out.kind, 'not-found')
})

test('reports a TLD with no RDAP service', async () => {
  const out = await core.lookupWhois('github.io')
  assert.equal(out.kind, 'no-rdap')
  assert.equal(out.tld, 'io')
  assert.equal(out.registry.website, 'https://www.nic.io/')
})
