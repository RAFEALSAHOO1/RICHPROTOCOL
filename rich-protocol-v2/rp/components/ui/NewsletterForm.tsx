'use client'

import { useState } from 'react'

export default function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setStatus('loading')

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      const data = await res.json()

      if (res.ok) {
        setStatus('success')
        setMessage('Network access verified. Check your inbox.')
        setEmail('')
      } else {
        setStatus('error')
        setMessage(data.error || 'Connection failed.')
      }
    } catch (err) {
      setStatus('error')
      setMessage('Terminal offline. Try again later.')
    }
  }

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="relative group">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={status === 'loading'}
          placeholder="ENTER SECURE EMAIL..."
          className="w-full bg-white/[0.02] border border-white/10 px-4 py-3 font-mono text-xs text-white placeholder:text-dim-3 focus:outline-none focus:border-gold/50 transition-colors disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className="absolute right-0 top-0 h-full px-6 bg-gold/5 border-l border-white/10 text-gold hover:bg-gold hover:text-black font-mono text-[10px] tracking-widest transition-all disabled:opacity-50"
        >
          {status === 'loading' ? 'LINKING...' : 'CONNECT'}
        </button>
      </form>

      {status === 'success' && (
        <p className="font-mono text-[10px] text-green-400 mt-2 uppercase tracking-widest animate-fade-in">
          {message}
        </p>
      )}
      {status === 'error' && (
        <p className="font-mono text-[10px] text-red-500 mt-2 uppercase tracking-widest animate-fade-in">
          {message}
        </p>
      )}
    </div>
  )
}
