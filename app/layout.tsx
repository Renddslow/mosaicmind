import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  icons: { icon: '/images/logo.webp' },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        {/* React hoists this into <head>; main.css stays a standalone file. */}
        <link rel="stylesheet" href="/main.css" />
        {children}
      </body>
    </html>
  )
}
