import Wave2ToolPage, { buildWave2ToolMetadata } from '@/components/tools/Wave2ToolPage'
import EmailDeliverabilityTestTool from '@/components/tools/EmailDeliverabilityTest/EmailDeliverabilityTestTool'
import { WAVE2_TOOLS_DATA } from '@/lib/tools/wave2ToolPagesData'

const cfg = WAVE2_TOOLS_DATA['email-deliverability-test']

export const metadata = buildWave2ToolMetadata(cfg)

export default function EmailDeliverabilityTestPage() {
  return <Wave2ToolPage cfg={cfg} toolSlot={<EmailDeliverabilityTestTool />} />
}
