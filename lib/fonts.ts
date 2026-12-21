import localFont from 'next/font/local'

// Self-hosted variable woff2 fonts downloaded from Google Fonts so production
// cloud builds never fail on transient Google Fonts edge responses.
export const jakarta = localFont({
  src: './font-files/jakarta-latin.woff2',
  weight: '400 800',
  style: 'normal',
  display: 'optional',
  variable: '--font-jakarta',
})

export const jetbrainsMono = localFont({
  src: './font-files/jetbrains-latin.woff2',
  weight: '400 700',
  style: 'normal',
  display: 'optional',
  preload: true,
  adjustFontFallback: false,
  variable: '--font-jetbrains-mono',
})
