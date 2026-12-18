import Wave2ToolPage, { buildWave2ToolMetadata } from '@/components/tools/Wave2ToolPage'
import DuplicateEmailRemoverTool from '@/components/tools/DuplicateEmailRemover/DuplicateEmailRemoverTool'
import { WAVE2_TOOLS_DATA } from '@/lib/tools/wave2ToolPagesData'

const cfg = WAVE2_TOOLS_DATA['duplicate-email-remover']

export const metadata = buildWave2ToolMetadata(cfg)

export default function DuplicateEmailRemoverPage() {
  return <Wave2ToolPage cfg={cfg} toolSlot={<DuplicateEmailRemoverTool />} />
}
