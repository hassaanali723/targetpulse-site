import Wave2ToolPage, { buildWave2ToolMetadata } from '@/components/tools/Wave2ToolPage'
import ReverseEmailLookupTool from '@/components/tools/ReverseEmailLookup/ReverseEmailLookupTool'
import { WAVE2_TOOLS_DATA } from '@/lib/tools/wave2ToolPagesData'

const cfg = WAVE2_TOOLS_DATA['reverse-email-lookup']

export const metadata = buildWave2ToolMetadata(cfg)

export default function ReverseEmailLookupPage() {
  return <Wave2ToolPage cfg={cfg} toolSlot={<ReverseEmailLookupTool />} />
}
