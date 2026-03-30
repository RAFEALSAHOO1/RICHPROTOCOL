import Link from 'next/link'
import GoldDivider from '@/components/ui/GoldDivider'
import { NAV_LINKS, SITE } from '@/lib/constants'
import NewsletterForm from '@/components/ui/NewsletterForm'

export default function Footer() {
  return (
    <footer className="mt-40 border-t border-white/5 bg-[#050505] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand & Mission */}
          <div className="md:col-span-2 space-y-6">
            <Link href="/home" className="font-heading text-3xl text-gold tracking-widest leading-none hover:text-white transition-colors">
              {SITE.name}
            </Link>
            <p className="font-mono text-xs text-dim-2 leading-relaxed max-w-sm uppercase">
              The definitive protocol for liquidity extraction and wealth architecture. Built for operators, not observers.
            </p>
            
            {/* API Integration Component */}
            <div className="max-w-md pt-4">
              <p className="font-mono text-[10px] text-dim-3 uppercase tracking-widest mb-3">SECURE NETWORK INTAKE</p>
              <NewsletterForm />
            </div>

            <div className="flex items-center gap-4 pt-4">
              <div className="w-2 h-2 bg-gold rounded-full animate-pulse" />
              <span className="font-mono text-[10px] text-gold uppercase tracking-[0.3em]">SYSTEM STATUS // OPERATIONAL</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <p className="font-mono text-[10px] text-dim-3 uppercase tracking-widest">NAVIGATION</p>
            <nav className="flex flex-col gap-3">
              {NAV_LINKS.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  className="font-mono text-xs text-dim-2 hover:text-gold uppercase tracking-wider transition-colors"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Legal/Ops */}
          <div className="space-y-6">
            <p className="font-mono text-[10px] text-dim-3 uppercase tracking-widest">PROTOCOL INFO</p>
            <div className="flex flex-col gap-3">
              <Link href="/terms" className="font-mono text-xs text-dim-2 hover:text-gold uppercase tracking-wider transition-colors">
                TERMS OF SERVICE
              </Link>
              <p className="font-mono text-xs text-dim-2 uppercase tracking-wider">
                VERSION 2.4.0_GOLD
              </p>
              <p className="font-mono text-xs text-dim-2 uppercase tracking-wider">
                UPTIME 99.98%
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-8">
          <p className="font-mono text-[9px] text-dim-3 uppercase tracking-[0.4em] text-center sm:text-left leading-loose">
            © {new Date().getFullYear()} RICH PROTOCOL. ALL RIGHTS RESERVED. <br className="sm:hidden" />
            <span className="text-gold/40">ANONYMITY IS THE ULTIMATE FLEX.</span>
          </p>
          
          <div className="flex items-center gap-6">
            <div className="h-4 w-px bg-white/10" />
            <p className="font-mono text-[9px] text-dim-3 uppercase tracking-widest">
              LND // NYC // DXB // SG
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
