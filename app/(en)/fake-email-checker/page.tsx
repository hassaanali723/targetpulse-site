import CheckerLanding, { checkerLandingMetadata } from '@/components/pages/CheckerLanding/CheckerLanding'
import content from '@/lib/checkerLandings/fake-email-checker'

export const metadata = checkerLandingMetadata(content)

export default function Page() {
  return <CheckerLanding c={content} />
}
