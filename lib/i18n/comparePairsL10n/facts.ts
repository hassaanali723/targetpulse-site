// Brand facts added for the localized compare pages, per language. Only the
// files with facts are imported here, so lib/i18n/alternativesL10n.ts can
// merge them without loading the page content.
import type { L10nLocale } from '@/lib/i18n/strings'
import type { AltFacts } from '@/lib/i18n/altBrands/types'
import { FACTS as itA } from './it/factsA'
import { FACTS as itB } from './it/factsB'
import { FACTS as deA } from './de/factsA'
import { FACTS as deB } from './de/factsB'
import { FACTS as esA } from './es/factsA'
import { FACTS as esB } from './es/factsB'
import { FACTS as ptbrA } from './pt-br/factsA'
import { FACTS as ptbrB } from './pt-br/factsB'
import { FACTS as frA } from './fr/factsA'
import { FACTS as frB } from './fr/factsB'
import { FACTS as nlA } from './nl/factsA'
import { FACTS as nlB } from './nl/factsB'
import { FACTS as plA } from './pl/factsA'
import { FACTS as plB } from './pl/factsB'
import { FACTS as idA } from './id/factsA'
import { FACTS as idB } from './id/factsB'
import { FACTS as jaA } from './ja/factsA'
import { FACTS as jaB } from './ja/factsB'
import { FACTS as koA } from './ko/factsA'
import { FACTS as koB } from './ko/factsB'
import { FACTS as trA } from './tr/factsA'
import { FACTS as trB } from './tr/factsB'

export const CMP_FACTS: Record<L10nLocale, Record<string, AltFacts>> = {
  it: { ...itA, ...itB },
  de: { ...deA, ...deB },
  es: { ...esA, ...esB },
  'pt-br': { ...ptbrA, ...ptbrB },
  fr: { ...frA, ...frB },
  nl: { ...nlA, ...nlB },
  pl: { ...plA, ...plB },
  id: { ...idA, ...idB },
  ja: { ...jaA, ...jaB },
  ko: { ...koA, ...koB },
  tr: { ...trA, ...trB },
}
