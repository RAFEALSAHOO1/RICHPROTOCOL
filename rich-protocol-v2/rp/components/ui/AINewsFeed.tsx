'use client'

import { useEffect, useState } from 'react'
import SectionBlock from '@/components/ui/SectionBlock'

interface NewsItem {
  id: number
  title: string
  time: string
  sentiment: 'BULLISH' | 'BEARISH' | 'NEUTRAL'
}

export default function AINewsFeed({ topic }: { topic: 'trading' | 'crypto' | 'affiliate' }) {
  const [news, setNews] = useState<NewsItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchNews() {
      try {
        const res = await fetch('/api/ai-news?topic=' + topic)
        const json = await res.json()
        setNews(json.data)
      } catch (err) {
        console.error('AI News Engine Failed', err)
      } finally {
        setLoading(false)
      }
    }
    fetchNews()
  }, [topic])

  return (
    <SectionBlock tag="AI AUTOMATION ENGINE // LIVE FEED" className="mt-20">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-2 h-2 bg-gold rounded-full animate-pulse" />
        <h3 className="font-heading text-2xl text-white uppercase tracking-widest">
           {topic} <span className="text-gold">INTELLIGENCE</span>
        </h3>
      </div>

      {loading ? (
        <div className="flex items-center justify-center p-10">
          <div className="w-6 h-6 border-b-2 border-gold rounded-full animate-spin" />
        </div>
      ) : (
        <div className="space-y-4">
          {news.map((item) => (
            <div key={item.id} className="p-4 bg-white/[0.02] border border-white/5 hover:border-gold/20 transition-all flex flex-col sm:flex-row justify-between gap-4 group">
              <div>
                <p className="font-mono text-[9px] text-dim-3 uppercase tracking-widest mb-2">{item.time}</p>
                <p className="font-mono text-sm pl-4 border-l-2 border-gold/40 group-hover:border-gold text-dim-1 transition-colors">{item.title}</p>
              </div>
              <div className="flex items-center">
                <span className={"font-mono text-[10px] uppercase tracking-widest px-3 py-1 " + 
                  (item.sentiment === 'BULLISH' ? 'text-green-500 bg-green-500/10' :
                  item.sentiment === 'BEARISH' ? 'text-red-500 bg-red-500/10' :
                  'text-dim-2 bg-white/5')
                }>
                  {item.sentiment}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </SectionBlock>
  )
}
