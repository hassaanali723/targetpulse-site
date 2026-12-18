import Wave2ToolPage, { buildWave2ToolMetadata } from '@/components/tools/Wave2ToolPage'
import BimiCheckerTool from '@/components/tools/BimiChecker/BimiCheckerTool'
import { WAVE2_TOOLS_DATA } from '@/lib/tools/wave2ToolPagesData'

const cfg = WAVE2_TOOLS_DATA['bimi-checker']

export const metadata = buildWave2ToolMetadata(cfg)

export default function BimiCheckerPage() {
  return <Wave2ToolPage cfg={cfg} toolSlot={<BimiCheckerTool />} />
}
