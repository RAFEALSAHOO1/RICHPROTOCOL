'use client'

import { useEffect } from 'react'
import Link from 'next/link'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Forward to RPC-Engine Debugging Console globally
    console.error('CRITICAL PROTOCOL FAILURE:', error)

    // Automatic System Recovery protocol
    const timer = setTimeout(() => {
      console.log('Initiating automatic recovery sequence...')
      reset()
    }, 5000)

    return () => clearTimeout(timer)
  }, [error, reset])

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 relative overflow-hidden font-mono">
      {/* Dynamic CRT Monitor Glitch Effect */}
      <div 
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: "radial-gradient(circle, rgba(255,0,0,0.1) 0%, rgba(0,0,0,0.9) 100%)",
          animation: "pulse 0.1s infinite alternate"
        }}
      />
      
      {/* Glitch Overlay Textures */}
      <div className="absolute top-0 w-full h-1 bg-white/20 blur-sm translate-y-[20vh] animate-pulse z-0" />
      <div className="absolute top-0 w-full h-[2px] bg-red-500/50 translate-y-[60vh] z-0" />

      <div className="relative z-10 text-center max-w-lg border border-red-500/30 bg-red-900/10 p-10 backdrop-blur-md shadow-[0_0_50px_rgba(255,0,0,0.1)]">
        <h2 className="text-4xl sm:text-6xl font-black text-red-500 mb-2 tracking-widest uppercase mb-4" style={{ textShadow: "4px 4px 0 rgba(255,0,0,0.3), -4px -4px 0 rgba(0,255,255,0.3)" }}>
          SYSTEM HALT
        </h2>
        
        <p className="text-xs text-red-400 mb-8 uppercase tracking-[0.3em] font-bold">
          UNRECOVERABLE KERNEL PANIC // PROTOCOL CORRUPTED
        </p>

        <p className="text-xs text-dim-2 mb-10 leading-relaxed tabular-nums">
          DUMP: {error.message || 'RUNTIME EXCEPTION'}<br/>
          MEMORY: 0x{Math.floor(Math.random() * 0xFFFFFF).toString(16).toUpperCase()}<br/>
          ACTION: MANUAL OVERRIDE REQUIRED
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => reset()}
            className="border border-red-500 text-red-500 px-6 py-3 text-xs tracking-[0.2em] font-bold hover:bg-red-500 hover:text-black transition-all uppercase"
          >
            EXECUTE REBOOT
          </button>
          
          <Link 
            href="/home"
            className="border border-dim-3 text-dim-2 px-6 py-3 text-xs tracking-[0.2em] hover:border-white hover:text-white transition-all uppercase"
          >
            RETURN TO HUB
          </Link>
        </div>
      </div>
    </div>
  )
}
