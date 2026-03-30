import type { Metadata } from 'next'
import PageShell from '@/components/PageShell'
import Button from '@/components/ui/Button'
import SectionBlock from '@/components/ui/SectionBlock'
import GoldDivider from '@/components/ui/GoldDivider'
import AINewsFeed from '@/components/ui/AINewsFeed'
import { AFFILIATE_LINKS } from '@/lib/constants'

export const metadata: Metadata = { title: 'AFFILIATE SYSTEM' }

const FUNNEL_STEPS = [
  {
    icon:   '◎',
    step:   'TRAFFIC',
    bullet: 'Drive targeted visitors with intent.',
    body:   'Organic, paid, or social — volume with intent is the goal. A viewer who wants money is already halfway converted.',
    tactics: [
      'Short-form video — TikTok, Instagram Reels',
      'SEO content for Google search traffic',
      'Paid ads — Meta, Google, TikTok',
      'Email list building for owned traffic',
    ],
  },
  {
    icon:   '◈',
    step:   'OFFER',
    bullet: 'Connect traffic to a matched offer.',
    body:   'Financial tools, trading platforms, software, education. The offer must match the exact desire the traffic already has.',
    tactics: [
      'High-ticket products (>$100 commission)',
      'Recurring SaaS (monthly commission)',
      'Trading and finance platforms',
      'Digital education products',
    ],
  },
  {
    icon:   '◆',
    step:   'CONVERSION',
    bullet: 'A page that turns clicks into action.',
    body:   'Landing page, bridge page, or direct link. Test everything. Optimize relentlessly. The difference between 2% and 5% conversion rate is everything.',
    tactics: [
      'Simple bridge pages — one CTA only',
      'Trust-first content funnels',
      'Email sequences post-click',
      'Retargeting visitors who did not convert',
    ],
  },
]

const METRICS = [
  { value: 'EPC',  label: 'Earnings Per Click', sub: 'Your north star metric' },
  { value: 'CR%',  label: 'Conversion Rate',    sub: 'Measure every funnel step' },
  { value: 'AOV',  label: 'Avg Order Value',    sub: 'Affects lifetime earnings' },
  { value: 'LTV',  label: 'Lifetime Value',     sub: 'Recurring commissions compound' },
]

export default function AffiliatePage() {
  return (
    <PageShell>
      <div className="max-w-5xl mx-auto px-6 sm:px-10 pb-24 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/[0.02] blur-[120px] rounded-full -z-10" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-gold/[0.03] blur-[100px] rounded-full -z-10" />

        {/* ── Header ────────────────────────────────────────────────────── */}
        <header className="pt-24 pb-16 sm:pt-32 border-b border-white/5 relative">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1.5 h-1.5 bg-gold rounded-full animate-pulse" />
            <p className="font-mono text-[10px] text-gold uppercase tracking-[0.4em]">SYSTEM CORE // 03</p>
          </div>

          <h1
            className="font-heading leading-[0.85] text-white animate-fade-up delay-100 fill-mode-forwards"
            style={{ fontSize: 'clamp(3.5rem, 11vw, 8.5rem)' }}
          >
            AFFILIATE<br />
            <span className="text-gold gold-glow">REVENUE</span>
          </h1>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mt-12">
            <p className="font-mono text-dim-2 text-sm sm:text-base max-w-xl leading-relaxed animate-fade-up delay-200 fill-mode-forwards">
              Zero inventory. Unlimited scale. The affiliate model is the ultimate 
              <span className="text-white font-bold ml-1">liquidity extraction system.</span>{' '}
              We don't build products; we build funnels that bridge attention to value.
            </p>
            
            <div className="flex flex-col gap-1 items-end animate-fade-up delay-300 fill-mode-forwards">
              <span className="font-mono text-[9px] text-dim-3 uppercase tracking-widest">SYSTEM YIELD</span>
              <span className="font-heading text-3xl text-gold tracking-tighter uppercase whitespace-nowrap">UNCAPPED</span>
            </div>
          </div>
        </header>

        {/* ── Formula Architecture ────────────────────────────────────────── */}
        <section className="py-20 animate-fade-up delay-400 opacity-0 fill-mode-forwards">
          <div className="flex items-center gap-4 mb-16">
            <h2 className="font-heading text-4xl text-white tracking-tight uppercase">
              REVENUE <span className="text-gold">ARCHITECTURE</span>
            </h2>
            <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
          </div>

          {/* Flow strip - Premium version */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
            {['TRAFFIC', 'OFFER', 'CONVERSION', 'COMMISSION'].map((step, i) => (
              <div key={step} className="relative group">
                <div className="watermorphism border border-white/10 p-6 clip-tr-xs group-hover:border-gold/30 transition-all duration-500">
                  <span className="font-mono text-[10px] text-gold/40 block mb-4">0{i + 1}</span>
                  <p className="font-heading text-xl text-white tracking-widest group-hover:text-gold transition-colors">{step}</p>
                </div>
                {i < 3 && (
                  <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 z-20">
                    <div className="w-6 h-6 border-t border-r border-gold/40 rotate-45" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Step detail cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {FUNNEL_STEPS.map((item, i) => (
              <div
                key={item.step}
                className="group relative watermorphism border border-white/5 hover:border-gold/20 p-10 clip-tr-lg transition-all duration-500 animate-fade-up opacity-0"
                style={{ animationDelay: `${0.6 + i * 0.15}s`, animationFillMode: 'forwards' }}
              >
                <div className="mb-8">
                   <div className="w-12 h-12 border border-gold/20 flex items-center justify-center text-gold font-mono text-xl group-hover:scale-110 transition-transform duration-500">
                     {item.icon}
                   </div>
                </div>

                <h3 className="font-heading text-3xl text-white mb-2 group-hover:text-gold transition-colors">{item.step}</h3>
                <p className="font-heading text-[11px] text-gold/60 uppercase tracking-[0.2em] mb-6">{item.bullet}</p>
                <p className="font-mono text-xs text-dim-2 leading-relaxed mb-10 opacity-80 group-hover:opacity-100 transition-opacity">
                  {item.body}
                </p>

                {/* Nested Tactics */}
                <div className="space-y-3 pt-6 border-t border-white/5">
                  <p className="font-mono text-[9px] text-dim-3 uppercase tracking-widest">TACTICAL DEPLOYMENT</p>
                  <div className="grid grid-cols-1 gap-2">
                    {item.tactics.map(t => (
                      <div key={t} className="flex items-center gap-3">
                        <div className="w-1 h-1 bg-gold/40 rounded-full" />
                        <span className="font-mono text-[10px] text-dim-2 group-hover:text-dim-1 transition-colors">{t}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Metrics ───────────────────────────────────────────────────── */}
        <section className="py-24">
          <SectionBlock tag="PERFORMANCE INDICATORS" gold>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 mt-8">
              {METRICS.map((m, i) => (
                <div key={m.value} className="relative group overflow-visible">
                  <div className="mb-4 overflow-visible">
                    <p className="font-heading text-5xl lg:text-7xl text-gold gold-glow group-hover:scale-105 transition-transform duration-500 pb-4 pt-2 leading-tight">{m.value}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="font-mono text-[11px] text-white uppercase tracking-widest">{m.label}</p>
                    <p className="font-mono text-[10px] text-dim-3 leading-tight uppercase opacity-60">{m.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionBlock>
        </section>

        {/* ── Operator Mindset ────────────────────────────────────────────── */}
        <section className="py-20 border-y border-white/5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
               <div className="absolute -left-12 top-0 w-px h-full bg-gradient-to-b from-gold/40 to-transparent" />
               <p className="font-mono text-[10px] text-gold uppercase tracking-[0.4em] mb-8">OPERATOR INITIALIZATION</p>
               <h2 className="font-heading text-5xl text-white uppercase leading-none mb-8">
                 THINK LIKE<br /><span className="text-gold italic">OWNER</span>, NOT<br />WORKER.
               </h2>
               <div className="space-y-6 max-w-md">
                 <p className="font-mono text-sm text-dim-2 leading-relaxed">
                   The affiliate market rewards <span className="text-white">Relentless Iteration.</span> Most participants treat this as a hobby and receive hobby-level checks. 
                 </p>
                 <p className="font-mono text-sm text-dim-2 leading-relaxed">
                   The Operator treats every click as a data point. Own the audience, control the funnel, and the commission becomes inevitable.
                 </p>
               </div>
            </div>

            <div className="watermorphism border border-white/10 p-12 clip-tr relative group overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-gold/[0.03] blur-[80px] -z-10 group-hover:bg-gold/[0.05] transition-all duration-700" />
               
               <div className="flex items-center gap-3 mb-10">
                 <div className="w-10 h-[1px] bg-gold/50" />
                 <span className="font-mono text-[11px] text-gold tracking-widest uppercase">SYSTEM RULES</span>
               </div>

               <div className="space-y-8">
                 {[
                   { label: 'QUARTERLY FOCUS', text: 'Master one traffic source until it yields >$5k/mo.' },
                   { label: 'REVENUE REINVEST', text: '50% of profit back into paid acquisition or tools.' },
                   { label: 'ATTENTION OWNERSHIP', text: 'Never send traffic direct to offer without capturing an email.' }
                 ].map((rule, i) => (
                   <div key={rule.label} className="flex gap-6 items-start">
                     <span className="font-mono text-xs text-gold/30 mt-1">0{i+1}</span>
                     <div className="space-y-2">
                       <p className="font-heading text-lg text-white group-hover:text-gold transition-colors">{rule.label}</p>
                       <p className="font-mono text-xs text-dim-3 leading-relaxed uppercase">{rule.text}</p>
                     </div>
                   </div>
                 ))}
               </div>
            </div>
          </div>
        </section>

        {/* ── AI News Engine ───────────────────────────────────────────── */}
        <section className="py-12">
          <AINewsFeed topic="affiliate" />
        </section>

        {/* ── CTA ───────────────────────────────────────────────────────── */}
        <section className="py-32 text-center relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[300px] bg-gold/[0.02] blur-[150px] -z-10" />
          
          <div className="max-w-2xl mx-auto px-6">
            <p className="font-mono text-[10px] text-gold uppercase tracking-[0.6em] mb-10 animate-fade-in">
              FINAL SYSTEM AUTHORIZATION
            </p>
            <h2 className="font-heading text-6xl sm:text-8xl text-white mb-12 uppercase leading-[0.9] tracking-tighter">
              SCALE TO THE <span className="text-gold gold-glow">MOON.</span>
            </h2>
            
            <div className="relative group inline-block w-full max-w-md">
              <div className="absolute inset-0 bg-gold blur-2xl opacity-5 group-hover:opacity-15 transition-opacity duration-500" />
              <Button href={AFFILIATE_LINKS.affiliate} external size="xl" pulse className="w-full h-20 text-xl tracking-[0.4em]">
                INITIALIZE PLATFORM
              </Button>
            </div>
            
            <p className="font-mono text-[10px] text-dim-3 mt-10 tracking-[0.2em] uppercase opacity-50">
              By entering, you agree to the revenue protocols.
            </p>
          </div>
        </section>

      </div>
    </PageShell>
  )
}
