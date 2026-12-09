import EnterprisePage, { enterpriseMetadata } from '@/components/pages/Enterprise/EnterprisePage'

export const metadata = enterpriseMetadata('pt-br')

export default function Page() {
  return <EnterprisePage locale="pt-br" />
}
