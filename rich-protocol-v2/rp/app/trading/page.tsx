import type { Metadata } from 'next'
import PageShell from '@/components/PageShell'
import Button from '@/components/ui/Button'
import SectionBlock from '@/components/ui/SectionBlock'
import GoldDivider from '@/components/ui/GoldDivider'
import RiskCalculator from '@/components/RiskCalculator'
import AINewsFeed from '@/components/ui/AINewsFeed'
import { AFFILIATE_LINKS, TRADING_RULES, TRADING_STATS } from '@/lib/constants'

export const metadata: Metadata = { title: 'TRADING SYSTEM' }

const CONCEPTS = [
  {
    term: 'Support & Resistance',
    def:  'Price zones where buyers and sellers clash historically. Trade from key levels — not in the middle of nowhere.',
  },
  {
    term: 'Trend Following',
    def:  'Higher highs + higher lows = uptrend. Lower highs + lower lows = downtrend. Always know which you are in.',
  },
  {
    term: 'Volume Confirmation',
    def:  'Price moves with volume carry weight. Price moves without volume are noise. Volume is the fuel.',
  },
  {
    term: 'Risk / Reward Ratio',
    def:  'Only take trades where potential profit is at least 2× the potential loss. Math always wins over emotion.',
  },
]

export default function TradingPage() {
  return (
    <PageShell>
      <div className="max-w-4xl mx-auto px-5 sm:px-8">

        {/* ── Header ────────────────────────────────────────────────────── */}
        <header className="pt-24 pb-16 sm:pt-32 relative">
          {/* Decorative Flare */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 blur-[100px] rounded-full pointer-events-none" />

          <div className="flex items-center gap-4 mb-6 animate-fade-in delay-100 opacity-0">
            <span className="w-12 h-px bg-gold/40" />
            <p className="section-tag text-gold !font-bold">SYSTEM 01 // RISK PROTOCOL</p>
          </div>

          <h1
            className="font-heading leading-[0.9] text-white animate-fade-up delay-200 opacity-0"
            style={{ fontSize: 'clamp(4rem, 12vw, 8rem)' }}
          >
            THE<br />
            <span className="text-gold gold-glow italic">TRADER'S EDGE</span>
          </h1>

          <p className="font-mono text-dim-2 text-xs sm:text-sm max-w-lg mt-8 leading-relaxed animate-fade-up delay-300 opacity-0">
            Professional trading is the ruthless elimination of noise.
            Below is the exact framework we use to extract capital from the markets.{' '}
            <span className="text-white">Operate with discipline or don't operate at all.</span>
          </p>
        </header>

        {/* ── Stats strip ───────────────────────────────────────────────── */}
        <div className="grid grid-cols-3 gap-4 sm:gap-6 py-12 animate-fade-up delay-400 opacity-0">
          {TRADING_STATS.map((s, i) => (
            <div key={s.label} className="group relative border border-white/5 watermorphism clip-tr-sm py-8 px-4 transition-all duration-500 hover:border-gold/30 overflow-visible">
              <p className="font-heading text-4xl sm:text-5xl text-gold group-hover:gold-glow transition-all duration-500 pb-2 leading-tight">{s.value}</p>
              <p className="section-tag text-dim-3 mt-2">{s.label}</p>
              <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>

        <GoldDivider dim className="animate-fade-in delay-400 opacity-0" />

        {/* ── Rules ─────────────────────────────────────────────────────── */}
        <section className="py-16">
          <div className="flex items-end justify-between mb-12 animate-fade-up delay-500 opacity-0">
            <h2 className="font-heading text-4xl sm:text-5xl text-white">
              <span className="text-gold">/</span> CORE RULES
            </h2>
            <p className="font-mono text-[10px] text-dim-3 tracking-widest uppercase pb-2">Non-negotiable parameters</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TRADING_RULES.map((rule, i) => (
              <div
                key={rule.num}
                className="group relative flex gap-6 border border-white/5 watermorphism clip-tr-xs px-8 py-7 hover:border-white/10 transition-all duration-500 animate-fade-up opacity-0"
                style={{ animationDelay: `${0.6 + i * 0.08}s`, animationFillMode: 'forwards' }}
              >
                <span className="font-mono text-[10px] text-gold/40 group-hover:text-gold shrink-0 pt-1.5 transition-colors">{rule.num}</span>
                <div>
                  <h3 className="font-heading text-2xl text-white group-hover:text-gold transition-colors duration-300 mb-2">
                    {rule.title}
                  </h3>
                  <p className="font-mono text-xs text-dim-2 leading-relaxed">{rule.body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <GoldDivider dim />

        {/* ── Key Concepts ──────────────────────────────────────────────── */}
        <section className="py-16">
          <SectionBlock tag="SYSTEM CONSTANTS" gold>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-6">
              {CONCEPTS.map(c => (
                <div key={c.term} className="group border-l border-white/10 hover:border-gold/30 pl-6 py-2 transition-colors duration-500">
                  <p className="font-heading text-xl text-white mb-2 group-hover:text-gold transition-colors">{c.term}</p>
                  <p className="font-mono text-xs text-dim-2 leading-relaxed">{c.def}</p>
                </div>
              ))}
            </div>
          </SectionBlock>
        </section>

        {/* ── Risk Calculator ───────────────────────────────────────────── */}
        <section className="pb-16">
          <RiskCalculator />
        </section>

        <GoldDivider dim />

        {/* ── AI News Engine ───────────────────────────────────────────── */}
        <section className="py-12">
          <AINewsFeed topic="trading" />
        </section>

        {/* ── CTA ───────────────────────────────────────────────────────── */}
        <section className="py-20 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gold/[0.02] blur-[80px] rounded-full translate-y-1/2" />
          <p className="section-tag text-gold mb-8 animate-pulse">◆ SIGNAL SOURCE ACTIVE ◆</p>
          <Button href={AFFILIATE_LINKS.trading} external size="xl" className="shadow-[0_0_50px_rgba(255,215,0,0.1)]">
            ENTER TRADING FLOOR
          </Button>
          <div className="mt-8 flex items-center justify-center gap-4">
            <div className="w-8 h-px bg-white/5" />
            <p className="font-mono text-[9px] text-dim-3 tracking-widest uppercase">
              Secure External Connection Required
            </p>
            <div className="w-8 h-px bg-white/5" />
          </div>
        </section>

      </div>
    </PageShell>
  )
}
