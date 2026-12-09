import EnterprisePage, { enterpriseMetadata } from '@/components/pages/Enterprise/EnterprisePage'

export const metadata = enterpriseMetadata('ja')

export default function Page() {
  return <EnterprisePage locale="ja" />
}
