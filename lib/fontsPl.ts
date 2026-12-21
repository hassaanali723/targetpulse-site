import localFont from 'next/font/local'

// Polish layout self-hosts both latin-ext and latin variable woff2 files so
// Polish characters (ą ć ę ł ń ś ź ż) render without network font fetches at build time.
export const jakarta = localFont({
  src: [
    { path: './font-files/jakarta-latin-ext.woff2', weight: '400 800', style: 'normal' },
    { path: './font-files/jakarta-latin.woff2', weight: '400 800', style: 'normal' },
  ],
  display: 'optional',
  variable: '--font-jakarta',
})

export const jetbrainsMono = localFont({
  src: [
    { path: './font-files/jetbrains-latin-ext.woff2', weight: '400 700', style: 'normal' },
    { path: './font-files/jetbrains-latin.woff2', weight: '400 700', style: 'normal' },
  ],
  display: 'optional',
  preload: true,
  adjustFontFallback: false,
  variable: '--font-jetbrains-mono',
})
