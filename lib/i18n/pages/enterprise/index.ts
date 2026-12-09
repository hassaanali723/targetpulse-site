import type { Locale } from '@/lib/i18n/clusters'
import type { EnterpriseStrings } from './types'
import { en } from './en'
import { it } from './it'
import { de } from './de'
import { es } from './es'
import { ptBr } from './pt-br'
import { fr } from './fr'
import { nl } from './nl'
import { pl } from './pl'
import { id } from './id'
import { ja } from './ja'
import { ko } from './ko'
import { tr } from './tr'

export type { EnterpriseStrings, EnterpriseFormStrings, EnterpriseCard } from './types'

// One file per language. A language is added here once its file is translated
// and reviewed, and at the same time to CLUSTERS.enterprise.
const STRINGS: Partial<Record<Locale, EnterpriseStrings>> = {
  en,
  it,
  de,
  es,
  'pt-br': ptBr,
  fr,
  nl,
  pl,
  id,
  ja,
  ko,
  tr,
}

export function getEnterpriseStrings(locale: Locale): EnterpriseStrings {
  return STRINGS[locale] ?? en
}
