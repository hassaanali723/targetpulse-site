import EnterprisePage, { enterpriseMetadata } from '@/components/pages/Enterprise/EnterprisePage'

export const metadata = enterpriseMetadata('nl')

export default function Page() {
  return <EnterprisePage locale="nl" />
}
