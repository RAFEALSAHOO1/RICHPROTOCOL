import type { Metadata } from 'next'
import Link from 'next/link'
import PageShell from '@/components/PageShell'
import Button from '@/components/ui/Button'
import GoldDivider from '@/components/ui/GoldDivider'
import { SITE } from '@/lib/constants'

export const metadata: Metadata = { title: 'SYSTEM ACCESS GRANTED' }

export default function AccessPage() {
  return (
    <PageShell>
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="max-w-2xl mx-auto text-center">
          {/* Access Granted Header */}
          <div className="mb-12">
            <div className="inline-block border border-gold/30 px-4 py-2 clip-tr-xs mb-8 animate-fade-in watermorphism">
              <p className="section-tag text-gold !font-bold">
                ◆ ACCESS GRANTED ◆
              </p>
            </div>

            <h1 className="font-heading text-6xl sm:text-8xl text-white mb-6 animate-fade-up delay-100 fill-mode-forwards">
              WELCOME<br />
              <span className="text-gold gold-glow italic">OPERATOR</span>
            </h1>

            <p className="font-mono text-dim-2 text-sm leading-relaxed animate-fade-up delay-200 fill-mode-forwards">
              Your network credentials have been verified. You now have access to the complete Rich Protocol ecosystem.
            </p>
          </div>

          <GoldDivider className="animate-fade-in delay-300 opacity-0" />

          {/* System Options */}
          <div className="py-12 space-y-6 animate-fade-up delay-400 opacity-0 fill-mode-forwards">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: 'TRADING', href: '/trading', desc: 'Execute systematic trades' },
                { label: 'CRYPTO', href: '/crypto', desc: 'Navigate crypto cycles' },
                { label: 'AFFILIATE', href: '/affiliate', desc: 'Build income streams' }
              ].map((sys, i) => (
                <Link
                  key={sys.href}
                  href={sys.href}
                  className="group block watermorphism clip-tr px-6 py-8 hover:border-gold/30 transition-all duration-500 animate-fade-up opacity-0"
                  style={{ animationDelay: `${0.5 + i * 0.1}s`, animationFillMode: 'forwards' }}
                >
                  <h3 className="font-heading text-2xl text-white group-hover:text-gold transition-colors mb-2">
                    {sys.label}
                  </h3>
                  <p className="font-mono text-xs text-dim-3 uppercase tracking-widest">
                    {sys.desc}
                  </p>
                  <div className="mt-4 flex justify-center">
                    <span className="text-gold group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-8 border-t border-white/5 animate-fade-in delay-600 opacity-0">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/home" className="font-mono text-xs text-dim-3 hover:text-gold transition-colors uppercase tracking-widest">
                Return to Hub
              </Link>
              <span className="hidden sm:inline text-dim-3">|</span>
              <span className="font-mono text-[10px] text-dim-3 uppercase tracking-widest">
                {SITE.name} v1.0
              </span>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  )
}