import Link from 'next/link'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: '404 - SECTOR NOT FOUND',
}

export default function NotFound() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
      
      {/* Void Animation Math */}
      <div 
        className="absolute w-[150vw] h-[150vw] sm:w-[80vw] sm:h-[80vw] border-[1px] border-gold/5 rounded-full z-0 opacity-20"
        style={{ animation: 'spin 60s linear infinite' }} 
      />
      <div 
        className="absolute w-[120vw] h-[120vw] sm:w-[60vw] sm:h-[60vw] border-[1px] border-gold/10 rounded-full z-0 opacity-40 mix-blend-screen"
        style={{ animation: 'spin 40s linear infinite reverse' }} 
      />
      <div 
        className="absolute w-[80vw] h-[80vw] sm:w-[40vw] sm:h-[40vw] border-[2px] border-gold/20 rounded-full z-0 pointer-events-none"
        style={{ animation: 'pulse 4s ease-in-out infinite alternate', boxShadow: 'inset 0 0 100px rgba(255,215,0,0.05)' }} 
      />

      <div className="relative z-10 text-center flex flex-col items-center">
        <h1 className="font-heading text-[120px] sm:text-[200px] leading-none text-transparent bg-clip-text bg-gradient-to-b from-white via-gold/50 to-black select-none">
          404
        </h1>
        
        <div className="bg-black/50 border border-gold/20 px-6 py-2 backdrop-blur-md mb-8 clip-tr-xs">
          <p className="font-mono text-[10px] text-gold uppercase tracking-[0.6em]">
            SECTOR CORRUPTED // ORPHANED NODE
          </p>
        </div>

        <p className="font-mono text-xs text-dim-2 max-w-md mx-auto leading-relaxed mb-12">
          The requested coordinate lies outside the Rich Protocol architecture.
          The engine cannot trace this path. Re-evaluate your trajectory.
        </p>

        <Link 
          href="/home" 
          className="group relative inline-flex items-center gap-4 bg-white/[0.02] border border-white/10 hover:border-gold/50 px-8 py-4 uppercase font-mono text-xs tracking-[0.3em] transition-all duration-500 overflow-hidden"
        >
          {/* Hover highlight line */}
          <div className="absolute top-0 left-0 w-0 h-[1px] bg-gold transition-all duration-500 group-hover:w-full" />
          
          <span className="text-gold group-hover:-translate-x-1 transition-transform">←</span>
          <span className="text-white group-hover:text-gold transition-colors">INITIATE RETURN</span>
          
          <div className="absolute bottom-0 right-0 w-0 h-[1px] bg-gold transition-all duration-500 group-hover:w-full" />
        </Link>
      </div>
    </div>
  )
}
