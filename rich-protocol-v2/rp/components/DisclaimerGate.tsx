'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Button from '@/components/ui/Button'
import { LS_KEYS } from '@/lib/constants'
import { trackEvent, recordVisit } from '@/lib/tracking'

export default function DisclaimerGate() {
  const router  = useRouter()
  const [ready,   setReady]   = useState(false)
  const [leaving, setLeaving] = useState(false)

  const handleAccept = async () => {
    setLeaving(true)
    localStorage.setItem(LS_KEYS.disclaimerAccepted, 'true')
    recordVisit() // Track visit count
    
    // Fire tracking event
    await trackEvent({ 
      event: 'DISCLAIMER_ACCEPTED',
      metadata: { source: 'organic' } 
    })

    setTimeout(() => {
      router.replace('/home')
    }, 800)
  }

  useEffect(() => {
    if (typeof window === 'undefined') return
    const accepted = localStorage.getItem(LS_KEYS.disclaimerAccepted)
    if (accepted === 'true') {
      router.replace('/home')
    } else {
      setReady(true)
    }
  }, [router])


  if (!ready) return null

  return (
    <div
      className={`
        fixed inset-0 z-[100] flex flex-col items-center justify-center
        bg-black px-6 transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]
        ${leaving ? 'scale-110 opacity-0' : 'scale-100 opacity-100'}
      `}
    >
      {/* Immersive Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-grid-gold bg-grid-40 opacity-[0.03]" aria-hidden />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/[0.05] blur-[150px] rounded-full" aria-hidden />
        <div className="absolute inset-0 bg-grain opacity-20 pointer-events-none" aria-hidden />
      </div>

      {/* Frame accents */}
      <div className="absolute inset-8 border border-white/5 pointer-events-none z-10">
        <div className="absolute top-0 left-0 w-12 h-[1px] bg-gold/40" />
        <div className="absolute top-0 left-0 w-[1px] h-12 bg-gold/40" />
        <div className="absolute bottom-0 right-0 w-12 h-[1px] bg-gold/40" />
        <div className="absolute bottom-0 right-0 w-[1px] h-12 bg-gold/40" />
      </div>

      {/* Content Container */}
      <div className="relative z-20 w-full max-w-2xl text-center">
        
        {/* Eyebrow */}
        <div className="flex items-center justify-center gap-4 mb-8 animate-fade-in">
          <div className="h-px w-8 bg-gold/30" />
          <p className="font-mono text-[10px] text-gold uppercase tracking-[0.5em]">
            SYSTEM LEVEL ACCESS // MANDATORY
          </p>
          <div className="h-px w-8 bg-gold/30" />
        </div>

        {/* Heading */}
        <h1
          className="font-heading leading-[0.8] mb-12 animate-fade-up delay-100 uppercase"
          style={{ fontSize: 'clamp(4rem, 15vw, 9rem)' }}
        >
          RISK<br />
          <span className="text-gold gold-glow">WARNING</span>
        </h1>

        {/* Disclaimer Card - Industry Grade */}
        <div className="relative bg-[#080808]/80 backdrop-blur-xl border border-white/10 p-10 sm:p-14 mb-12 animate-fade-up delay-200 clip-tr-lg text-left group overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold/[0.02] blur-3xl -z-10 group-hover:bg-gold/[0.05] transition-all duration-700" />
          
          <div className="space-y-6 font-mono text-[13px] leading-relaxed text-dim-2">
            <div className="flex gap-4">
              <span className="text-gold/40 mt-1">[01]</span>
              <p>
                <span className="text-white font-bold">EDUCATIONAL PROTOCOL:</span> Everything within this platform is for educational purposes only. Rich Protocol does not provide financial, investment, or legal advice.
              </p>
            </div>
            
            <div className="flex gap-4">
              <span className="text-gold/40 mt-1">[02]</span>
              <p>
                <span className="text-white font-bold">CAPITAL EXPOSURE:</span> Trading and crypto assets involve significant risk. Total loss of capital is possible and expected for untrained participants.
              </p>
            </div>

            <div className="flex gap-4">
              <span className="text-gold/40 mt-1">[03]</span>
              <p>
                <span className="text-white font-bold">NO GUARANTEES:</span> Past results are backtested or historical and provide zero indication of future performance.
              </p>
            </div>

            <div className="flex gap-4">
              <span className="text-gold/40 mt-1">[04]</span>
              <p>
                <span className="text-white font-bold">LEGAL CAPACITY:</span> By entering, you confirm you are of legal age (18+) and accept 100% liability for any and all financial outcomes.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="animate-fade-up delay-400 flex flex-col items-center gap-6">
          <div className="relative group w-full max-w-sm">
            <div className="absolute inset-0 bg-gold blur-2xl opacity-10 group-hover:opacity-20 transition-opacity duration-500" />
            <Button onClick={handleAccept} size="xl" className="w-full h-20 text-xl tracking-[0.4em] uppercase" pulse>
              AUTHORIZE & ENTER
            </Button>
          </div>
          
          <div className="flex items-center gap-3 opacity-40">
            <div className="w-1.5 h-[1px] bg-white/40" />
            <p className="font-mono text-[9px] text-dim-3 tracking-widest uppercase">
              DECRYPTING SYSTEM ASSETS
            </p>
            <div className="w-1.5 h-[1px] bg-white/40" />
          </div>
        </div>
      </div>

      {/* Branding fix */}
      <footer className="absolute bottom-10 left-0 w-full text-center z-20">
         <p className="font-heading text-gold/30 text-2xl tracking-[0.6em] uppercase">
           RICH PROTOCOL
         </p>
      </footer>
    </div>
  )
}
