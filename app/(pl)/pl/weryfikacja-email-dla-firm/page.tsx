import EnterprisePage, { enterpriseMetadata } from '@/components/pages/Enterprise/EnterprisePage'

export const metadata = enterpriseMetadata('pl')

export default function Page() {
  return <EnterprisePage locale="pl" />
}
