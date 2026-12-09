import EnterprisePage, { enterpriseMetadata } from '@/components/pages/Enterprise/EnterprisePage'

export const metadata = enterpriseMetadata('tr')

export default function Page() {
  return <EnterprisePage locale="tr" />
}
