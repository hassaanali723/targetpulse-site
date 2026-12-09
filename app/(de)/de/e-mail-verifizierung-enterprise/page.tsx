import EnterprisePage, { enterpriseMetadata } from '@/components/pages/Enterprise/EnterprisePage'

export const metadata = enterpriseMetadata('de')

export default function Page() {
  return <EnterprisePage locale="de" />
}
