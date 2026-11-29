import type { Metadata } from 'next'
import B2bLeadSpokePage from '@/components/b2b-leads/B2bLeadSpokePage'
import { B2B_LEADS_MAP } from '@/lib/b2bLeadsData'

const brand = B2B_LEADS_MAP.rocketreach
const CANONICAL = `/b2b-leads/${brand.slug}`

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
  return <B2bLeadSpokePage brand={brand} />
}
