import CrmCleaningPage, { crmCleaningMetadata } from '@/components/pages/CrmCleaning/CrmCleaningPage'

export const metadata = crmCleaningMetadata('fr')

export default function Page() {
  return <CrmCleaningPage locale="fr" />
}
