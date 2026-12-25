import fs from 'node:fs'

const banned = [
  'delve',
  'dive into',
  'crucial',
  'vital',
  'essential',
  'comprehensive',
  'robust',
  'seamless',
  'seamlessly',
  'leverage',
  'utilize',
  'navigate',
  'landscape',
  'realm',
  "in today's",
  'game-changer',
  'unlock',
  'empower',
  'streamline',
  'effortlessly',
  'furthermore',
  'moreover',
  'additionally',
  'in conclusion',
  'ultimately',
  'harness',
  'elevate',
  'look no further',
  'supercharge',
  'revolutionize',
  'take it to the next level',
  'best-in-class',
  'top-notch',
  'skyrocket',
  'powerhouse',
  'magic',
  'secret sauce',
  'silver bullet',
  'smtp',
]

const files = [
  'app/(en)/email-extractor/page.tsx',
  'app/(en)/dkim-generator/page.tsx',
  'app/(en)/dmarc-generator/page.tsx',
  'app/(en)/email-permutator/page.tsx',
  'app/(en)/bimi-generator/page.tsx',
  'app/(en)/spam-word-checker/page.tsx',
  'app/(en)/email-signature-generator/page.tsx',
  'components/tools/EmailExtractor/EmailExtractorTool.tsx',
  'components/tools/DkimGenerator/DkimGeneratorTool.tsx',
  'components/tools/DmarcGenerator/DmarcGeneratorTool.tsx',
  'components/tools/EmailPermutator/EmailPermutatorTool.tsx',
  'components/tools/BimiGenerator/BimiGeneratorTool.tsx',
  'components/tools/SpamWordChecker/SpamWordCheckerTool.tsx',
  'components/tools/EmailSignature/EmailSignatureTool.tsx',
  'lib/emailTypesData.ts',
  'components/email-types/MailboxRiskInspector.tsx',
  'components/email-types/EmailTypeSpokePage.tsx',
  'app/(en)/email-types/page.tsx',
  'app/(en)/email-types/no-reply-emails/page.tsx',
  'app/(en)/email-types/ai-managed-mailboxes/page.tsx',
  'app/(en)/email-types/email-abuse/page.tsx',
  'lib/altWave2Data.ts',
  'components/alternatives/AltWave2SavingsCalculator.tsx',
  'components/alternatives/AltWave2Page.tsx',
  'app/(en)/prospeo-alternative/page.tsx',
  'app/(en)/verifalia-alternative/page.tsx',
  'app/(en)/captainverify-alternative/page.tsx',
  'app/(en)/cognism-alternative/page.tsx',
  'app/(en)/emailhippo-alternative/page.tsx',
  'lib/tools/wave2ToolPagesData.ts',
  'components/tools/Wave2ToolPage.tsx',
  'components/tools/EmailDeliverabilityTest/EmailDeliverabilityTestTool.tsx',
  'components/tools/BlacklistChecker/BlacklistCheckerTool.tsx',
  'components/tools/BimiChecker/BimiCheckerTool.tsx',
  'components/tools/ReverseEmailLookup/ReverseEmailLookupTool.tsx',
  'components/tools/DuplicateEmailRemover/DuplicateEmailRemoverTool.tsx',
  'app/(en)/email-deliverability-test/page.tsx',
  'app/(en)/blacklist-checker/page.tsx',
  'app/(en)/bimi-checker/page.tsx',
  'app/(en)/reverse-email-lookup/page.tsx',
  'app/(en)/duplicate-email-remover/page.tsx',
  'app/(en)/directory/outgrow/page.tsx',
  'content/blog/outgrow-review.md',
  'content/blog/what-is-outgrow.md',
  'content/blog/outgrow-login.md',
  'content/blog/outgrow-quiz-maker.md',
  'content/blog/outgrow-google-sheets-integration.md',
  'content/blog/outgrow-guide.md',
  'app/(en)/directory/mailerlite/page.tsx',
  'content/blog/mailerlite-review.md',
  'content/blog/what-is-mailerlite.md',
  'content/blog/mailerlite-login.md',
  'content/blog/mailerlite-automation.md',
  'content/blog/mailerlite-integrations.md',
  'content/blog/mailerlite-guide.md',
]

// Since plan 30 the English copy of these tools lives in strings modules next to
// the other languages. Only the English object (`const en`) is scanned there.
const englishBlocks = [
  'lib/i18n/tools/emailExtractorStrings.ts',
  'lib/i18n/tools/extractorToolStrings.ts',
  'lib/i18n/tools/dkimGeneratorStrings.ts',
  'lib/i18n/tools/dkimToolStrings.ts',
  'lib/i18n/tools/dmarcGeneratorStrings.ts',
  'lib/i18n/tools/dmarcToolStrings.ts',
  'lib/i18n/tools/bimiGeneratorStrings.ts',
  'lib/i18n/tools/bimiToolStrings.ts',
  'lib/i18n/tools/emailSignatureStrings.ts',
  'lib/i18n/tools/signatureToolStrings.ts',
  'lib/i18n/tools/emailPermutatorStrings.ts',
  'lib/i18n/tools/emailPermutatorToolStrings.ts',
  'lib/i18n/tools/spamWordCheckerStrings.ts',
  'lib/i18n/tools/spamWordCheckerToolStrings.ts',
  'lib/i18n/tools/plusAddressingStrings.ts',
  'lib/i18n/tools/plusAddressingToolStrings.ts',
]

/** The text of `const en ... = {` up to the next top-level const or export. */
function englishBlock(text) {
  const start = text.search(/^const en/m)
  if (start < 0) return ''
  const rest = text.slice(start + 1)
  const end = rest.search(/^(const |export )/m)
  return end < 0 ? rest : rest.slice(0, end)
}

let foundCount = 0
const sources = [
  ...files.map((f) => [f, fs.readFileSync(f, 'utf8')]),
  ...englishBlocks.filter((f) => fs.existsSync(f)).map((f) => [`${f} (English)`, englishBlock(fs.readFileSync(f, 'utf8'))]),
]
for (const [f, text] of sources) {
  // Mask Outgrow's official tier name "Essentials" before substring scanning for "essential"
  const content = text.replace(/\bEssentials\b/g, 'TierPlanName').toLowerCase()
  for (const b of banned) {
    if (content.includes(b)) {
      console.error(`Banned word "${b}" found in ${f}`)
      foundCount++
    }
  }
}

if (foundCount === 0) {
  console.log('Zero banned words found across all tool pages and components!')
} else {
  process.exit(1)
}
