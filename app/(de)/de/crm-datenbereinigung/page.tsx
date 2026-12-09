import CrmCleaningPage, { crmCleaningMetadata } from '@/components/pages/CrmCleaning/CrmCleaningPage'

export const metadata = crmCleaningMetadata('de')

export default function Page() {
  return <CrmCleaningPage locale="de" />
}
