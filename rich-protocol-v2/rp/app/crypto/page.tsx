import type { Metadata } from 'next'
import PageShell from '@/components/PageShell'
import Button from '@/components/ui/Button'
import SectionBlock from '@/components/ui/SectionBlock'
import GoldDivider from '@/components/ui/GoldDivider'
import AINewsFeed from '@/components/ui/AINewsFeed'
import { AFFILIATE_LINKS } from '@/lib/constants'

export const metadata: Metadata = { title: 'CRYPTO SYSTEM' }

const CYCLE = [
  {
    phase:  'ACCUMULATION',
    bullet: 'Smart money buys quietly.',
    body:   'Price is flat and boring. No one is talking about crypto. Retail has capitulated. This is where serious positions are built — not during the hype.',
  },
  {
    phase:  'MARKUP',
    bullet: 'Trend established. Ride it.',
    body:   'Price breaks structure. Retail begins noticing. Media coverage starts. The trend is your confirmation — size into it with discipline.',
  },
  {
    phase:  'DISTRIBUTION',
    bullet: 'Euphoria. Smart money exits.',
    body:   'Everyone is a genius. Volume spikes. Headlines go mainstream. Smart money sells into retail buying. Reduce exposure systematically.',
  },
  {
    phase:  'MARKDOWN',
    bullet: 'The collapse. Most retail holds.',
    body:   'The decline begins. Retail holds and hopes. The system exits early and waits. Cash is a position. The next cycle starts soon.',
  },
]

const PRINCIPLES = [
  { num: '01', rule: 'BITCOIN LEADS',            detail: 'BTC dominance dictates market direction. Never make altcoin decisions without checking BTC first.' },
  { num: '02', rule: 'CYCLE AWARENESS',          detail: 'Halving cycles create predictable expansion windows. Know exactly where you are in the macro cycle.' },
  { num: '03', rule: 'ALTCOINS ARE LEVERAGE',    detail: 'High upside, high downside. Size accordingly. Never more than 5–10% of portfolio in any single alt.' },
  { num: '04', rule: 'TAKE PROFITS IN FIAT',     detail: 'Unrealized gains are not real. Move profits to stable assets at key resistance levels. Always.' },
  { num: '05', rule: 'ON-CHAIN IS TRUTH',         detail: 'Whale wallets, exchange flows, holder data — on-chain tells you what price cannot. Study it.' },
  { num: '06', rule: 'CASH IS AMMUNITION',        detail: 'Holding stablecoins in bear markets is a strategy. Deploy when fear is maximum. Not before.' },
]

export default function CryptoPage() {
  return (
    <PageShell>
      <div className="max-w-5xl mx-auto px-6 sm:px-10 pb-24 relative">
        {/* Background decorative elements */}
        <div className="absolute top-20 left-0 w-72 h-72 bg-gold/5 blur-[120px] rounded-full -z-10 pointer-events-none" />
        <div className="absolute top-40 right-0 w-96 h-96 bg-gold/[0.03] blur-[150px] rounded-full -z-10 pointer-events-none" />

        {/* ── Header ────────────────────────────────────────────────────── */}
        <header className="pt-24 pb-16 sm:pt-32 relative">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px w-12 bg-gold/30" />
            <p className="font-mono text-[10px] text-gold uppercase tracking-[0.4em] animate-fade-in">SYSTEM CORE // 02</p>
          </div>

          <h1
            className="font-heading leading-[0.9] text-white animate-fade-up delay-100 fill-mode-forwards"
            style={{ fontSize: 'clamp(4rem, 12vw, 9rem)' }}
          >
            CRYPTO<br />
            <span className="text-gold gold-glow">ASSETS</span>
          </h1>

          <div className="flex flex-col md:flex-row md:items-end gap-8 mt-10">
            <p className="font-mono text-dim-2 text-sm sm:text-base max-w-lg leading-relaxed animate-fade-up delay-200 fill-mode-forwards">
              The crypto market is not a chaotic casino. It is a{' '}
              <span className="text-white font-bold border-b border-gold/20 pb-0.5">mathematical cycle</span> 
              governed by supply halving and liquidity flows. We do not gamble; we extract.
            </p>
            
            <div className="hidden md:block flex-1 h-px bg-white/5 mb-3" />
            
            <div className="flex flex-col gap-2 animate-fade-up delay-300 fill-mode-forwards">
              <span className="font-mono text-[10px] text-dim-3 uppercase tracking-widest">MARKET STATUS</span>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-gold animate-pulse rounded-full" />
                <span className="font-heading text-xl text-white tracking-widest uppercase">ACTIVE ACCUMULATION</span>
              </div>
            </div>
          </div>
        </header>

        {/* ── Market Cycle ──────────────────────────────────────────────── */}
        <section className="py-20 border-t border-white/5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-mono text-[10px] text-gold/60 uppercase tracking-[0.3em] mb-3">THE MACRO VIEW</p>
              <h2 className="font-heading text-4xl sm:text-5xl text-white tracking-tight">
                THE MARKET <span className="text-gold italic">CYCLES</span>
              </h2>
            </div>
            <p className="font-mono text-[11px] text-dim-3 uppercase tracking-wider max-w-[240px] leading-relaxed">
              Understand the geometry of the market to predict its next expansion.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-1">
            {CYCLE.map((item, i) => (
              <div
                key={item.phase}
                className="group relative watermorphism border border-white/5 hover:border-gold/30 p-8 transition-all duration-500 overflow-hidden animate-fade-up opacity-0"
                style={{ animationDelay: `${0.4 + i * 0.15}s`, animationFillMode: 'forwards' }}
              >
                {/* Background index number */}
                <span className="absolute -bottom-6 -right-4 font-heading text-[120px] text-white/[0.02] transition-colors group-hover:text-gold/[0.03] select-none pointer-events-none">
                  0{i + 1}
                </span>

                <div className="relative z-10">
                  <div className={`w-8 h-8 flex items-center justify-center border ${i === 1 ? 'border-gold bg-gold/5' : 'border-white/10'} mb-8 transition-colors group-hover:border-gold/50`}>
                    <span className={`font-mono text-xs ${i === 1 ? 'text-gold' : 'text-dim-2'}`}>{i + 1}</span>
                  </div>
                  
                  <h3 className="font-heading text-3xl text-white mb-4 group-hover:text-gold transition-colors">{item.phase}</h3>
                  <p className="font-heading text-sm text-gold/80 mb-6 uppercase tracking-widest leading-snug">{item.bullet}</p>
                  <p className="font-mono text-xs text-dim-2 leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
                    {item.body}
                  </p>
                </div>
                
                {/* Hover line effect */}
                <div className="absolute left-0 bottom-0 w-0 h-1 bg-gold transition-all duration-500 group-hover:w-full" />
              </div>
            ))}
          </div>
        </section>

        {/* ── Principles ────────────────────────────────────────────────── */}
        <section className="py-24">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="px-4 py-1.5 border border-gold/20 bg-gold/5 clip-tr-xs mb-6">
              <p className="font-mono text-[9px] text-gold uppercase tracking-[0.5em]">OPERATING PROTOCOLS</p>
            </div>
            <h2 className="font-heading text-5xl sm:text-6xl text-white mb-6 uppercase tracking-tight">
              6 CORE <span className="text-gold gold-glow">PRINCIPLES</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border border-white/5">
            {PRINCIPLES.map((p, i) => (
              <div
                key={p.num}
                className="group p-10 border-r border-b border-white/5 hover:bg-gold/[0.01] transition-all duration-300 animate-fade-up opacity-0"
                style={{ animationDelay: `${0.8 + i * 0.1}s`, animationFillMode: 'forwards' }}
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="font-mono text-[10px] text-gold py-1 border-b border-gold/40">{p.num}</div>
                  <h3 className="font-heading text-2xl text-white leading-tight uppercase group-hover:text-gold transition-colors">
                    {p.rule}
                  </h3>
                </div>
                <p className="font-mono text-[13px] text-dim-2 leading-relaxed group-hover:text-dim-1 transition-colors">
                  {p.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Volatility ────────────────────────────────────────────────── */}
        <section className="py-20 lg:py-32">
          <SectionBlock tag="RISK PROTOCOL // VOLATILITY" gold>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-4 items-center">
              <div className="space-y-6">
                <p className="font-mono text-dim-1 text-base leading-relaxed">
                  The crypto market is the most volatile asset class in human history. 
                  <span className="block mt-4 text-white font-heading text-2xl uppercase tracking-wider">
                    Volatility is not danger.<br/>Lack of sizing is danger.
                  </span>
                </p>
                <p className="font-mono text-dim-2 text-sm leading-relaxed">
                  A 30% drop is a common Tuesday in crypto. We solve this through 
                  <span className="text-gold mx-1 underline decoration-gold/30 underline-offset-4">Inverse Leverage Sizing.</span> 
                  As volatility increases, your position size MUST decrease to maintain the same monetary risk.
                </p>
              </div>
              
              <div className="bg-white/[0.02] border border-white/10 p-8 clip-tr relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 blur-3xl -z-10" />
                <p className="font-mono text-[10px] text-gold uppercase tracking-[0.3em] mb-6">SYSTEM ADVISORY</p>
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span className="font-mono text-xs text-dim-3">MAX ALLOCATION</span>
                    <span className="font-heading text-lg text-white">15% TOTAL CAP</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span className="font-mono text-xs text-dim-3">TAKEOFF THRESHOLD</span>
                    <span className="font-heading text-lg text-white">2.5X R/R MIN</span>
                  </div>
                  <div className="flex justify-between items-center overflow-visible">
                    <span className="font-mono text-xs text-dim-3">EXIT STRATEGY</span>
                    <span className="font-heading text-lg text-gold gold-glow tracking-widest pb-1 leading-tight">ALGORITHMIC</span>
                  </div>
                </div>
              </div>
            </div>
          </SectionBlock>
        </section>

        {/* ── AI News Engine ───────────────────────────────────────────── */}
        <section className="py-12">
          <AINewsFeed topic="crypto" />
        </section>

        {/* ── CTA ───────────────────────────────────────────────────────── */}
        <section className="py-20 mt-12 bg-gold/[0.02] border border-gold/10 clip-tr-lg relative overflow-hidden group">
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-gold/10 blur-[100px] rounded-full group-hover:bg-gold/20 transition-all duration-700" />
          
          <div className="relative z-10 text-center px-6">
            <p className="font-mono text-xs text-gold uppercase tracking-[0.5em] mb-8 animate-pulse">
              PROTOCOL INITIATED
            </p>
            <h2 className="font-heading text-5xl sm:text-7xl text-white mb-10 leading-none uppercase">
              READY TO BE<br /><span className="text-gold">RICH?</span>
            </h2>
            <div className="max-w-xs mx-auto">
              <Button href={AFFILIATE_LINKS.crypto} external size="xl" pulse className="w-full">
                ACCESS SYSTEM
              </Button>
            </div>
            <div className="flex items-center justify-center gap-4 mt-10 opacity-40 group-hover:opacity-100 transition-opacity duration-500">
              <div className="h-px w-8 bg-white/20" />
              <p className="font-mono text-[9px] text-dim-3 tracking-widest">ENCRYPTION ACTIVE // SSL VERIFIED</p>
              <div className="h-px w-8 bg-white/20" />
            </div>
          </div>
        </section>

      </div>
    </PageShell>
  )
}
