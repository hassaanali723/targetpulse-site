import EnterprisePage, { enterpriseMetadata } from '@/components/pages/Enterprise/EnterprisePage'

export const metadata = enterpriseMetadata('ko')

export default function Page() {
  return <EnterprisePage locale="ko" />
}
