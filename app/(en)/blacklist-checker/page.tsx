import Wave2ToolPage, { buildWave2ToolMetadata } from '@/components/tools/Wave2ToolPage'
import BlacklistCheckerTool from '@/components/tools/BlacklistChecker/BlacklistCheckerTool'
import { WAVE2_TOOLS_DATA } from '@/lib/tools/wave2ToolPagesData'

const cfg = WAVE2_TOOLS_DATA['blacklist-checker']

export const metadata = buildWave2ToolMetadata(cfg)

export default function BlacklistCheckerPage() {
  return <Wave2ToolPage cfg={cfg} toolSlot={<BlacklistCheckerTool />} />
}
