import CrmCleaningPage, { crmCleaningMetadata } from '@/components/pages/CrmCleaning/CrmCleaningPage'

export const metadata = crmCleaningMetadata('id')

export default function Page() {
  return <CrmCleaningPage locale="id" />
}
