'use client'

import { useEffect, useState } from 'react'

/**Global Console Overrider for Debug Mode*/
export default function DebugConsole() {
  const [logs, setLogs] = useState<string[]>([])
  const [visible, setVisible] = useState(false)
  const [fps, setFps] = useState(60)

  useEffect(() => {
    // Check if we are in dev or debug mode is on
    const isDebug = process.env.NEXT_PUBLIC_DEBUG_MODE === 'true'
    if (!isDebug) return

    // Hotkey toggle (Press '`' / tilde)
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === '\`' || e.key === '~') {
        setVisible(v => !v)
      }
    }
    window.addEventListener('keydown', handleKey)

    // Intercept console.log and console.error
    const ogLog = console.log
    const ogError = console.error

    console.log = (...args) => {
      setLogs(prev => [...prev.slice(-19), `[INFO] ${args.join(' ')}`])
      ogLog(...args)
    }

    console.error = (...args) => {
      setLogs(prev => [...prev.slice(-19), `[ERR] ${args.join(' ')}`])
      ogError(...args)
    }

    // FPS Counter approximation
    let frames = 0
    let lastTime = performance.now()
    
    const countFPS = () => {
      frames++
      const now = performance.now()
      if (now - lastTime >= 1000) {
        setFps(Math.round((frames * 1000) / (now - lastTime)))
        frames = 0
        lastTime = now
      }
      requestAnimationFrame(countFPS)
    }
    const rafId = requestAnimationFrame(countFPS)

    return () => {
      window.removeEventListener('keydown', handleKey)
      console.log = ogLog
      console.error = ogError
      cancelAnimationFrame(rafId)
    }
  }, [])

  if (!visible) return null

  return (
    <div className="fixed top-0 right-0 w-80 h-full bg-black/90 border-l border-gold/30 p-4 font-mono text-xs z-[99999] overflow-y-auto backdrop-blur-md">
      <div className="flex justify-between items-center mb-6 border-b border-white/20 pb-2 text-gold">
        <span className="font-bold tracking-widest">RPC-ENGINE DEBUG</span>
        <span>{fps} FPS</span>
      </div>
      <div className="space-y-1">
        {logs.map((log, i) => (
          <div key={i} className={log.startsWith('[ERR]') ? 'text-red-500' : 'text-dim-2'}>
            {log}
          </div>
        ))}
        {logs.length === 0 && <div className="text-dim-3 italic">Awaiting telemetry...</div>}
      </div>
    </div>
  )
}
