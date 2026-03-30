import type { Metadata } from 'next'
import PageShell from '@/components/PageShell'
import GoldDivider from '@/components/ui/GoldDivider'

export const metadata: Metadata = { title: 'TERMS & DISCLAIMER' }

const SECTIONS = [
  {
    id:    '01',
    title: 'NO FINANCIAL ADVICE',
    body: [
      'All content published on Rich Protocol — including articles, calculators, strategies, system descriptions, and all other materials — is provided for educational and informational purposes only.',
      'Nothing on this website constitutes financial advice, investment advice, trading advice, or any type of professional advisory service. Rich Protocol is not a licensed financial advisor, broker, dealer, or registered investment advisor.',
      'Always conduct independent research and consult a qualified licensed financial professional before making any investment decision.',
    ],
  },
  {
    id:    '02',
    title: 'NO GUARANTEE OF PROFIT',
    body: [
      'Rich Protocol makes no representations or warranties about the accuracy, reliability, or suitability of any information, strategies, or systems described on this website.',
      'Past performance of any trading system, strategy, or example shown here does not guarantee, predict, or imply future results. Any discussion of potential profits is hypothetical and for illustrative purposes only.',
      'Markets are unpredictable. Strategies that have worked historically may not work in the future.',
    ],
  },
  {
    id:    '03',
    title: 'USER RESPONSIBILITY FOR LOSSES',
    body: [
      'By accessing Rich Protocol, you acknowledge that you are solely and entirely responsible for all financial decisions, trades, and investments you make.',
      'Rich Protocol, its owners, contributors, and affiliates accept no responsibility or liability whatsoever for any losses, damages, or financial harm arising from your use of information presented on this website.',
      'Trading and investing in financial markets, including cryptocurrencies, carries substantial risk of loss. Only trade or invest capital you can afford to lose entirely.',
    ],
  },
  {
    id:    '04',
    title: 'EDUCATIONAL PURPOSE ONLY',
    body: [
      'All systems, strategies, calculators, and content on this platform are presented for educational purposes only. They illustrate frameworks and concepts — not specific trading or investment instructions to be followed.',
      'Rich Protocol is not responsible for how you interpret or apply any educational content found here. Content cannot account for your specific financial situation, risk tolerance, or investment objectives.',
    ],
  },
  {
    id:    '05',
    title: 'AFFILIATE DISCLOSURE',
    body: [
      'Rich Protocol participates in affiliate marketing programs. Some links on this website are affiliate links — we may earn a commission if you click through and make a purchase or sign up for a service.',
      'This does not affect the price you pay. Affiliate relationships do not influence our content or system recommendations.',
      'You should independently verify the reputation, regulatory status, and suitability of any third-party platform before using it.',
    ],
  },
  {
    id:    '06',
    title: 'RISK WARNING',
    body: [
      'Trading financial instruments including stocks, forex, commodities, futures, options, and cryptocurrencies carries a high level of risk and may not be suitable for all individuals.',
      'The high degree of leverage available can work against you as well as for you. Before deciding to trade or invest, carefully consider your objectives, level of experience, and risk appetite.',
      'You could sustain a loss of some or all of your initial investment. Do not invest money you cannot afford to lose entirely.',
    ],
  },
  {
    id:    '07',
    title: 'LIMITATION OF LIABILITY',
    body: [
      'To the maximum extent permitted by applicable law, Rich Protocol excludes all representations, warranties, and conditions relating to this website and the use of this website.',
      'Rich Protocol will not be liable for any indirect, incidental, special, consequential, or punitive damages — including loss of profits, data, goodwill, or other intangible losses — resulting from your access to or use of this website.',
    ],
  },
  {
    id:    '08',
    title: 'JURISDICTION & ELIGIBILITY',
    body: [
      'This website is intended for users who are 18 years of age or older. By accessing this website, you confirm that you are at least 18 years old.',
      'This website may not be suitable for users in jurisdictions where the content, strategies, or platforms discussed are prohibited or restricted. It is your sole responsibility to ensure compliance with the laws of your jurisdiction.',
    ],
  },
]

export default function TermsPage() {
  return (
    <PageShell>
      <div className="max-w-3xl mx-auto px-5 sm:px-8">

        {/* ── Header ────────────────────────────────────────────────────── */}
        <header className="pt-16 pb-12 sm:pt-20 border-b border-border">

          <p className="section-tag text-gold animate-fade-in delay-100 opacity-0">
            LEGAL DOCUMENTATION
          </p>

          <h1
            className="font-heading leading-none text-white mt-4 animate-fade-up delay-200 opacity-0"
            style={{ fontSize: 'clamp(3rem, 10vw, 6rem)' }}
          >
            TERMS &amp;<br />
            <span className="text-gold">DISCLAIMER</span>
          </h1>

          {/* Warning card */}
          <div className="mt-8 border border-gold/35 bg-gold/5 clip-tr p-6 sm:p-8 animate-fade-up delay-300 opacity-0">
            <p className="font-heading text-2xl text-gold mb-2">⚠ READ THIS FIRST</p>
            <p className="font-mono text-xs text-dim-1 leading-relaxed">
              Rich Protocol is an educational platform. Nothing here is financial advice.
              Trading and investing involve substantial risk of loss.
              You are solely responsible for all decisions you make with your money.
            </p>
          </div>
        </header>

        {/* ── Table of Contents ─────────────────────────────────────────── */}
        <nav className="py-10 animate-fade-up delay-400 opacity-0">
          <p className="section-tag text-dim-3 mb-5">CONTENTS</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-6">
            {SECTIONS.map(s => (
              <a
                key={s.id}
                href={`#section-${s.id}`}
                className="flex items-center gap-3 font-mono text-xs text-dim-2 hover:text-gold transition-colors duration-200 py-0.5"
              >
                <span className="text-gold/40 font-bold">{s.id}</span>
                {s.title}
              </a>
            ))}
          </div>
        </nav>

        <GoldDivider dim />

        {/* ── Sections ──────────────────────────────────────────────────── */}
        <div className="py-12 space-y-5">
          {SECTIONS.map((section, i) => (
            <div
              key={section.id}
              id={`section-${section.id}`}
              className="border border-border bg-surface clip-tr px-7 py-7 sm:px-9 sm:py-8 scroll-mt-20 animate-fade-up opacity-0"
              style={{ animationDelay: `${0.45 + i * 0.05}s`, animationFillMode: 'forwards' }}
            >
              {/* Section header */}
              <div className="flex items-center gap-4 mb-5">
                <span className="font-mono text-2xs text-gold shrink-0">{section.id}</span>
                <div className="flex-1 h-px bg-border" />
              </div>

              <h2 className="font-heading text-2xl sm:text-3xl text-white mb-5">
                {section.title}
              </h2>

              <div className="space-y-3">
                {section.body.map((para, j) => (
                  <p key={j} className="font-mono text-xs text-dim-2 leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <GoldDivider dim />

        {/* ── Acknowledgement ───────────────────────────────────────────── */}
        <section className="py-12 mb-4">
          <div className="border border-border bg-surface clip-tr px-7 py-7">
            <p className="section-tag text-gold mb-4">ACKNOWLEDGEMENT</p>
            <p className="font-mono text-xs text-dim-2 leading-relaxed mb-3">
              By using this website, you confirm that you have read, understood, and agreed to all
              terms and disclaimers above. All financial decisions are made entirely at your own risk.
            </p>
            <p className="font-mono text-2xs text-dim-3">
              ◆ Rich Protocol does not provide financial consultation services of any kind.
            </p>
          </div>
        </section>

      </div>
    </PageShell>
  )
}
