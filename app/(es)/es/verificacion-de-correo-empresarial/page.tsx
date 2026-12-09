import EnterprisePage, { enterpriseMetadata } from '@/components/pages/Enterprise/EnterprisePage'

export const metadata = enterpriseMetadata('es')

export default function Page() {
  return <EnterprisePage locale="es" />
}
