import type { Metadata } from 'next'
import VerifyForWave2Page from '@/components/verify-for/VerifyForWave2Page'
import { VERIFY_FOR_WAVE2_MAP } from '@/lib/verifyForWave2Data'

const brand = VERIFY_FOR_WAVE2_MAP['la-growth-machine']
const CANONICAL = `/verify-for/${brand.slug}`

export const metadata: Metadata = {
  title: { absolute: brand.metaTitle },
  description: brand.metaDescription,
  alternates: { canonical: `https://giggal.ai${CANONICAL}` },
  openGraph: {
    siteName: 'Giggal.ai',
    images: [{ url: '/og-card.png', width: 1200, height: 630, alt: `${brand.name} Email Verification` }],
    title: brand.metaTitle,
    description: brand.metaDescription,
    url: `https://giggal.ai${CANONICAL}`,
    type: 'website',
  },
}

export default function Page() {
  return <VerifyForWave2Page brand={brand} />
}
