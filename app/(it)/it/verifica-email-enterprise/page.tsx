import EnterprisePage, { enterpriseMetadata } from '@/components/pages/Enterprise/EnterprisePage'

export const metadata = enterpriseMetadata('it')

export default function Page() {
  return <EnterprisePage locale="it" />
}
