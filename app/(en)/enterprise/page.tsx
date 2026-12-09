import EnterprisePage, { enterpriseMetadata } from '@/components/pages/Enterprise/EnterprisePage'

export const metadata = enterpriseMetadata('en')

export default function Page() {
  return <EnterprisePage locale="en" />
}
