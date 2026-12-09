import type { Metadata } from 'next'
import { hreflangAlternates } from '@/lib/i18n/clusters'

const TITLE = 'CRM Data Cleansing and Cleanup: A CRM Hygiene Guide'
const DESC =
  'CRM data cleansing in 7 steps: find bad records, verify every email, keep catch-all contacts and set a CRM hygiene schedule for HubSpot, Salesforce or CSV.'

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | Giggal.ai` },
  description: DESC,
  alternates: {
    canonical: '/use-cases/crm-data-cleaning',
    languages: hreflangAlternates('useCaseCrmDataCleaning'),
  },
  openGraph: {
    siteName: 'Giggal.ai',
    images: [{ url: '/blog/covers/outreach-email-deliverability.webp', width: 1600, height: 840, alt: 'Giggal.ai CRM data cleansing and CRM hygiene' }],
    title: TITLE,
    description: DESC,
    url: 'https://giggal.ai/use-cases/crm-data-cleaning',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESC,
  },
}

export default function CrmDataCleaningLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
