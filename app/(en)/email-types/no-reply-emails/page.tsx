import type { Metadata } from 'next'
import EmailTypeSpokePage from '@/components/email-types/EmailTypeSpokePage'
import { EMAIL_TYPE_MAP } from '@/lib/emailTypesData'

const spoke = EMAIL_TYPE_MAP['no-reply-emails']
const CANONICAL = `/email-types/${spoke.slug}`

export const metadata: Metadata = {
  title: { absolute: spoke.metaTitle },
  description: spoke.metaDescription,
  alternates: { canonical: `https://giggal.ai${CANONICAL}` },
  openGraph: {
    siteName: 'Giggal.ai',
    images: [{ url: '/og-card.png', width: 1200, height: 630, alt: `${spoke.shortName} Deliverability Guide` }],
    title: spoke.metaTitle,
    description: spoke.metaDescription,
    url: `https://giggal.ai${CANONICAL}`,
    type: 'article',
  },
}

export default function Page() {
  return <EmailTypeSpokePage spoke={spoke} />
}
