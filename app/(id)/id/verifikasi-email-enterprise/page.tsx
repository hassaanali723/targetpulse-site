import EnterprisePage, { enterpriseMetadata } from '@/components/pages/Enterprise/EnterprisePage'

export const metadata = enterpriseMetadata('id')

export default function Page() {
  return <EnterprisePage locale="id" />
}
