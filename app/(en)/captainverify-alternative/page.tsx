import type { Metadata } from 'next'
import AltWave2Page from '@/components/alternatives/AltWave2Page'
import { ALT_WAVE2_MAP } from '@/lib/altWave2Data'

const cfg = ALT_WAVE2_MAP.captainverify
const CANONICAL = `/${cfg.slug}-alternative`

export const metadata: Metadata = {
  title: { absolute: cfg.metaTitle },
  description: cfg.metaDescription,
  alternates: { canonical: CANONICAL },
  openGraph: {
    siteName: 'Giggal.ai',
    images: [{ url: '/og-card.png', width: 1200, height: 630, alt: `${cfg.name} Alternative | Giggal.ai` }],
    title: cfg.ogTitle,
    description: cfg.metaDescription,
    url: `https://giggal.ai${CANONICAL}`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: cfg.ogTitle,
    description: cfg.metaDescription,
  },
}

export default function Page() {
  return <AltWave2Page cfg={cfg} />
}
