import EnterprisePage, { enterpriseMetadata } from '@/components/pages/Enterprise/EnterprisePage'

export const metadata = enterpriseMetadata('fr')

export default function Page() {
  return <EnterprisePage locale="fr" />
}
