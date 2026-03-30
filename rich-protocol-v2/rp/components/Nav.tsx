'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { NAV_LINKS, SITE } from '@/lib/constants'
import { cn } from '@/lib/utils'
import { trackEvent, recordVisit } from '@/lib/tracking'

// ─── PREMIUM SVG ICONS ───────────────────────────────────────────────────────

const ICONS: Record<string, React.ReactNode> = {
  TRADING: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3v18h18" />
      <path d="m19 9-5 5-4-4-3 3" />
    </svg>
  ),
  CRYPTO: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v12" />
      <path d="M12 10.5h3.5l.5.5v1l-.5.5H12" />
      <path d="M12 13.5h3.5l.5.5v1l-.5.5H12" />
    </svg>
  ),
  AFFILIATE: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  ),
}

export default function Nav() {
  const path = usePathname()
  const [uptime, setUptime] = useState('00:00:00')

  useEffect(() => {
    // ─── USER TRACKING ───────────────────────────────────────────────────────
    recordVisit()
    trackEvent({ event: 'PAGE_VIEW' })

    const start = Date.now()
    const timer = setInterval(() => {
      const diff = Math.floor((Date.now() - start) / 1000)
      const h = Math.floor(diff / 3600).toString().padStart(2, '0')
      const m = Math.floor((diff % 3600) / 60).toString().padStart(2, '0')
      const s = (diff % 60).toString().padStart(2, '0')
      setUptime(`${h}:${m}:${s}`)
    }, 1000)
    return () => clearInterval(timer)
  }, [path])

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* Top Status Bar - Industry Grade Detail */}
      <div className="watermorphism border-b border-white/5 h-6 flex items-center justify-between px-4 sm:px-8 border-t border-t-gold/10">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-1 h-1 bg-gold rounded-full animate-pulse" />
            <span className="font-mono text-[8px] text-gold/60 uppercase tracking-[0.3em]">SECURE_SERVER_03</span>
          </div>
          <div className="h-2 w-px bg-white/10" />
          <span className="font-mono text-[8px] text-dim-3 uppercase tracking-[0.2em]">UPTIME: {uptime}</span>
        </div>
        
        <div className="hidden sm:flex items-center gap-4">
          <span className="font-mono text-[8px] text-dim-3 uppercase tracking-[0.2em]">LND // DXB // SG</span>
          <div className="h-2 w-px bg-white/10" />
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-[8px] text-gold/40 uppercase tracking-[0.2em]">PROTO_V2.4</span>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="watermorphism border-b border-white/5 h-14 sm:h-16 flex items-center justify-between px-5 sm:px-8">
        
        {/* Brand */}
        <Link
          href="/home"
          className="font-heading text-gold text-2xl tracking-[0.4em] hover:text-white transition-all duration-500 hover:scale-105"
        >
          RP
        </Link>

        {/* Links */}
        <nav className="flex items-center gap-1 sm:gap-4">
          {NAV_LINKS.map(({ label, href }) => {
            const active = path === href
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  'group relative flex items-center justify-center h-10 px-4 transition-all duration-500 clip-tr-xs',
                  active ? 'text-gold' : 'text-dim-2 hover:text-white',
                )}
              >
                {/* Desktop Label */}
                <div className="hidden sm:flex items-center gap-3">
                  <div className={cn('transition-transform duration-500 group-hover:scale-110', active ? 'scale-100' : 'scale-90 opacity-40 group-hover:opacity-100')}>
                    {ICONS[label]}
                  </div>
                  <span className="font-mono text-[10px] tracking-widest uppercase">
                    {label}
                  </span>
                </div>

                {/* Mobile Icon Only */}
                <span className="inline sm:hidden">
                  {ICONS[label]}
                </span>

                {/* Active Indicator Line */}
                {active && (
                  <span className="absolute -bottom-[1px] inset-x-4 h-0.5 bg-gold shadow-[0_0_10px_rgba(255,215,0,0.4)]" />
                )}

                {/* Hover Effect */}
                {!active && (
                  <span className="absolute inset-0 bg-gold/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Right side decoration */}
        <div className="hidden lg:flex items-center gap-3 opacity-40">
           <div className="h-px w-8 bg-white/10" />
           <p className="font-mono text-[9px] text-dim-3 uppercase tracking-widest">AUTHORIZED_ACCESS</p>
        </div>
      </div>
    </header>
  )
}
