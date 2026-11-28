// Hand-written /compare pairs in every language (2026-11-28). A pair renders
// its own content when this language has it; otherwise the template in
// lib/i18n/compareL10n.ts is used. Facts here only fill brands the
// alternative pages have not translated yet.
import type { L10nLocale } from '@/lib/i18n/strings'
import type { CompareL10nContent, CompareL10nUi } from './types'
import * as loc_it from './it'
import * as loc_de from './de'
import * as loc_es from './es'
import * as loc_ptbr from './pt-br'
import * as loc_fr from './fr'
import * as loc_nl from './nl'
import * as loc_pl from './pl'
import * as loc_id from './id'
import * as loc_ja from './ja'
import * as loc_ko from './ko'
import * as loc_tr from './tr'

const MODS: Record<L10nLocale, { CONTENT: Record<string, CompareL10nContent | null>; UI: CompareL10nUi | null }> = {
  it: loc_it,
  de: loc_de,
  es: loc_es,
  'pt-br': loc_ptbr,
  fr: loc_fr,
  nl: loc_nl,
  pl: loc_pl,
  id: loc_id,
  ja: loc_ja,
  ko: loc_ko,
  tr: loc_tr,
}

/** The 20 pairs written by hand on 2026-11-27, in English slug form. */
export const CMP_L10N_PAIRS = ['hunter-vs-snovio', 'snovio-vs-apollo', 'hunter-vs-anymailfinder', 'hunter-vs-findymail', 'hunter-vs-leadmagic', 'apollo-vs-findymail', 'findymail-vs-leadmagic', 'apollo-vs-leadmagic', 'snovio-vs-findymail', 'findymail-vs-anymailfinder', 'neverbounce-vs-briteverify', 'kickbox-vs-briteverify', 'emailable-vs-kickbox', 'clearout-vs-kickbox', 'millionverifier-vs-kickbox', 'emailable-vs-clearout', 'millionverifier-vs-debounce', 'millionverifier-vs-clearout', 'debounce-vs-emailable', 'bouncer-vs-emailable'] as const

export function compareContentL10n(locale: L10nLocale, versus: string): CompareL10nContent | null {
  return MODS[locale].CONTENT[versus] ?? null
}

export function compareUiL10n(locale: L10nLocale): CompareL10nUi | null {
  return MODS[locale].UI
}
