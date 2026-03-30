import type { Metadata } from 'next'
import Link from 'next/link'
import PageShell from '@/components/PageShell'
import GoldDivider from '@/components/ui/GoldDivider'

export const metadata: Metadata = { title: 'HOME' }

const SYSTEMS = [
  {
    num:   '01',
    label: 'TRADING',
    href:  '/trading',
    line1: 'Systematic entries. Defined risk.',
    line2: 'No emotions. Pure execution.',
    tags:  ['Charts', 'Levels', 'Position Sizing'],
  },
  {
    num:   '02',
    label: 'CRYPTO',
    href:  '/crypto',
    line1: 'Ride cycles. Manage volatility.',
    line2: 'Stack asymmetric bets.',
    tags:  ['Market Cycles', 'On-Chain', 'Altcoins'],
  },
  {
    num:   '03',
    label: 'AFFILIATE',
    href:  '/affiliate',
    line1: 'Traffic → Offer → Conversion.',
    line2: 'Build income that runs 24 / 7.',
    tags:  ['Funnels', 'Systems', 'Leverage'],
  },
]

export default function HomePage() {
  return (
    <PageShell>
      {/* ── BACKGROUND FX ────────────────────────────────────────────────── */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-gold/5 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-gold/10 blur-[150px] rounded-full animate-glow-pulse" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8">

        {/* ── Hero ──────────────────────────────────────────────────────── */}
        <section className="pt-24 pb-16 sm:pt-36 sm:pb-24 text-center">

          <div className="inline-block border border-gold/30 px-3 py-1 clip-tr-xs mb-8 animate-fade-in delay-100 opacity-0 watermorphism">
            <p className="section-tag text-gold !font-bold">
              ◆ SYSTEM ACCESS: GRANTED ◆
            </p>
          </div>

          <h1
            className="font-heading leading-[0.85] mt-2 mb-8 animate-fade-up delay-200 opacity-0 select-none"
            style={{ fontSize: 'clamp(5rem, 18vw, 11rem)' }}
          >
            RICH<br />
            <span className="text-gold gold-glow italic">PROTOCOL</span>
          </h1>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 mb-12 animate-fade-up delay-300 opacity-0">
            <p className="font-mono text-dim-2 text-xs uppercase tracking-[0.3em]">
              TRADING SYSTEM
            </p>
            <span className="hidden sm:inline w-1 h-1 bg-gold/40 rounded-full" />
            <p className="font-mono text-dim-2 text-xs uppercase tracking-[0.3em]">
              CRYPTO CYCLES
            </p>
            <span className="hidden sm:inline w-1 h-1 bg-gold/40 rounded-full" />
            <p className="font-mono text-dim-2 text-xs uppercase tracking-[0.3em]">
              AFFILIATE REVENUE
            </p>
          </div>

          <p className="font-heading text-white text-3xl sm:text-4xl leading-tight max-w-2xl mx-auto animate-fade-up delay-400 opacity-0 group">
            Most chase markets.{' '}
            <span className="text-gold group-hover:gold-glow transition-all duration-500">Wealthy operators build systems.</span>
          </p>

          {/* Separator */}
          <div className="max-w-xs mx-auto flex items-center gap-4 mt-14 animate-fade-in delay-500 opacity-0">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
            <span className="font-mono text-[9px] text-dim-3 tracking-widest3 uppercase whitespace-nowrap">
              EST. 2025 // V1.0
            </span>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent via-gold/40 to-transparent" />
          </div>
        </section>

        <GoldDivider className="animate-fade-in delay-700 opacity-0" />

        {/* ── System Cards ──────────────────────────────────────────────── */}
        <section className="py-14 space-y-6">
          {SYSTEMS.map((sys, i) => (
            <Link
              key={sys.href}
              href={sys.href}
              className={`
                group relative flex items-center justify-between
                watermorphism clip-tr
                px-8 py-7 sm:px-10 sm:py-9
                hover:border-gold/30
                hover:shadow-[0_0_50px_rgba(255,215,0,0.03)]
                transition-all duration-500 cubic-bezier(0.16, 1, 0.3, 1)
                animate-fade-up opacity-0
                hover:-translate-y-1 hover:scale-[1.01] active:scale-[0.99]
              `}
              style={{ animationDelay: `${0.8 + i * 0.12}s`, animationFillMode: 'forwards' }}
            >
              {/* Card Accent */}
              <div className="absolute top-0 left-0 w-[2px] h-0 bg-gold transition-all duration-500 group-hover:h-full" />

              <div className="flex items-start gap-8 relative z-10">
                {/* Number */}
                <div className="font-mono text-[10px] text-dim-3 mt-1.5 flex flex-col items-center gap-1">
                  <span>{sys.num}</span>
                  <div className="w-px h-8 bg-border/40 group-hover:bg-gold/40 transition-colors" />
                </div>

                {/* Text */}
                <div>
                  <h2 className="font-heading text-4xl sm:text-5xl text-white group-hover:text-gold group-hover:gold-glow transition-all duration-500 mb-2">
                    {sys.label}
                  </h2>
                  <p className="font-mono text-xs text-dim-2 leading-relaxed max-w-sm">
                    {sys.line1} <span className="text-white/60">{sys.line2}</span>
                  </p>
                  <div className="flex flex-wrap gap-2 mt-5">
                    {sys.tags.map(t => (
                      <span key={t} className="font-mono text-[9px] text-dim-3 border border-white/5 bg-white/[0.02] px-2 py-1 tracking-widest leading-none">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Indicator */}
              <div className="hidden sm:flex flex-col items-center gap-2 group-hover:translate-x-2 transition-transform duration-500">
                <div className="w-10 h-10 border border-white/5 rounded-full flex items-center justify-center group-hover:border-gold group-hover:bg-gold/5 transition-all duration-500">
                  <span className="text-dim-3 group-hover:text-gold transition-colors duration-500 font-mono text-sm">→</span>
                </div>
                <span className="font-mono text-[8px] text-dim-3 tracking-widest opacity-0 group-hover:opacity-100 transition-opacity uppercase">Select</span>
              </div>
            </Link>
          ))}
        </section>

        {/* ── Bottom signal ─────────────────────────────────────────────── */}
        <div className="text-center pb-16 animate-fade-in delay-1100 opacity-0">
          <p className="section-tag text-dim-3 tracking-widest2">select a system above ↑</p>
        </div>

      </div>
    </PageShell>
  )
}
