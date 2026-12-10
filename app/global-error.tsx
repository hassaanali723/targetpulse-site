'use client'

import { useEffect } from 'react'

// Replaces Next.js's default "Application error: a client-side exception has
// occurred" screen. If the error is a missing JavaScript file after a deploy,
// it reloads once (same guard as components/AssetReload.tsx), which fetches
// fresh HTML and fixes the page. Any other error shows a short message with a
// reload button. Next.js only uses this file in production builds.

declare global {
  interface Window {
    __giggalAssetReload?: () => void
    __giggalIsChunkError?: (x: unknown) => boolean
  }
}

export default function GlobalError({ error }: { error: Error & { digest?: string } }) {
  useEffect(() => {
    if (window.__giggalIsChunkError?.(error)) window.__giggalAssetReload?.()
  }, [error])

  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif', background: '#f8fafc', color: '#0f172a' }}>
        <main style={{ maxWidth: 520, margin: '0 auto', padding: '96px 24px', textAlign: 'center' }}>
          <p style={{ fontSize: 22, fontWeight: 800, margin: '0 0 12px' }}>Giggal.ai</p>
          <h1 style={{ fontSize: 26, fontWeight: 800, margin: '0 0 12px' }}>This page did not load correctly</h1>
          <p style={{ fontSize: 16, lineHeight: 1.6, color: '#475569', margin: '0 0 28px' }}>
            Please reload the page. If it still does not load, go to the home page.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{ background: '#4f46e5', color: '#fff', border: 0, borderRadius: 12, padding: '12px 24px', fontSize: 15, fontWeight: 800, cursor: 'pointer', marginRight: 12 }}
          >
            Reload the page
          </button>
          <a href="/" style={{ color: '#4f46e5', fontWeight: 800, fontSize: 15 }}>
            Go to the home page
          </a>
        </main>
      </body>
    </html>
  )
}
