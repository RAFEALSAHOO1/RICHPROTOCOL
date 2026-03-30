import type { Metadata } from 'next'
import '@/styles/globals.css'
import { SITE } from '@/lib/constants'
import BackgroundSystem from '@/components/BackgroundSystem'
import DebugConsole from '@/components/ui/DebugConsole'

// ─── METADATA ────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: {
    default:  SITE.name,
    template: `%s — ${SITE.name}`,
  },
  description: SITE.description,
  robots:      { index: false, follow: false },
  openGraph: {
    title:       SITE.name,
    description: SITE.description,
    url:         SITE.url,
    siteName:    SITE.name,
    type:        'website',
  },
}

// ─── LAYOUT ──────────────────────────────────────────────────────────────────

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="text-white antialiased bg-black relative min-h-screen">
        <BackgroundSystem />
        <div className="cinematic-mesh z-0" />
        <div className="relative z-10">{children}</div>
        <DebugConsole />
      </body>
    </html>
  )
}
