import { NextResponse } from 'next/server'

// NewsAPI key - Add your key from https://newsapi.org
const NEWS_API_KEY = process.env.NEWS_API_KEY || 'demo' // Replace with actual key

// Fallback mock data if API fails or no key
const MOCK_NEWS_DATABASE = {
  trading: [
    { id: 1, title: 'AI detects massive order block on BTC/USD at 90k support.', time: '2 mins ago', sentiment: 'BULLISH' },
    { id: 2, title: 'Algorithmic liquidations wipe $400M in leverage.', time: '14 mins ago', sentiment: 'BEARISH' },
    { id: 3, title: 'Institutional volume spike detected in SPX options.', time: '1 hour ago', sentiment: 'NEUTRAL' }
  ],
  crypto: [
    { id: 1, title: 'On-chain heuristics show whale accumulation of ETH.', time: '5 mins ago', sentiment: 'BULLISH' },
    { id: 2, title: 'New DEX protocol hits $1B TVL in 24 hours.', time: '22 mins ago', sentiment: 'BULLISH' },
    { id: 3, title: 'Regulatory AI scanner flags potential SEC probe on stablecoins.', time: '2 hours ago', sentiment: 'BEARISH' }
  ],
  affiliate: [
    { id: 1, title: 'TikTok organic reach algorithm updated; short hooks prioritized.', time: 'JUST NOW', sentiment: 'NEUTRAL' },
    { id: 2, title: 'SaaS recurring commission offers converting at 4.2% globally.', time: '30 mins ago', sentiment: 'BULLISH' },
    { id: 3, title: 'Meta ad CPMs drop 15% WoW in finance niches.', time: '3 hours ago', sentiment: 'BULLISH' }
  ]
}

function analyzeSentiment(title: string): 'BULLISH' | 'BEARISH' | 'NEUTRAL' {
  const bullishWords = ['up', 'gain', 'bull', 'rise', 'surge', 'rally', 'growth', 'profit', 'boom']
  const bearishWords = ['down', 'loss', 'bear', 'drop', 'fall', 'crash', 'decline', 'sell', 'dump']

  const lowerTitle = title.toLowerCase()
  const bullishScore = bullishWords.filter(word => lowerTitle.includes(word)).length
  const bearishScore = bearishWords.filter(word => lowerTitle.includes(word)).length

  if (bullishScore > bearishScore) return 'BULLISH'
  if (bearishScore > bullishScore) return 'BEARISH'
  return 'NEUTRAL'
}

function getTimeAgo(publishedAt: string): string {
  const now = new Date()
  const published = new Date(publishedAt)
  const diffMs = now.getTime() - published.getTime()
  const diffMins = Math.floor(diffMs / 60000)

  if (diffMins < 1) return 'JUST NOW'
  if (diffMins < 60) return `${diffMins} mins ago`
  const diffHours = Math.floor(diffMins / 60)
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`
  return 'RECENT'
}

async function fetchRealNews(topic: string) {
  const queries = {
    trading: 'trading OR finance OR stock market',
    crypto: 'cryptocurrency OR bitcoin OR ethereum OR crypto',
    affiliate: 'affiliate marketing OR digital marketing OR online business'
  }

  const query = queries[topic as keyof typeof queries] || 'trading'

  try {
    const url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&sortBy=publishedAt&apiKey=${NEWS_API_KEY}&pageSize=5&language=en`
    const res = await fetch(url, { next: { revalidate: 300 } }) // Cache for 5 mins

    if (!res.ok) throw new Error(`NewsAPI error: ${res.status}`)

    const data = await res.json()
    if (data.status !== 'ok') throw new Error(`NewsAPI response: ${data.message}`)

    return data.articles.slice(0, 3).map((article: any, index: number) => ({
      id: index + 1,
      title: article.title,
      time: getTimeAgo(article.publishedAt),
      sentiment: analyzeSentiment(article.title)
    }))
  } catch (error) {
    console.error('[AI News] Failed to fetch real news:', error)
    return null
  }
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const topic = searchParams.get('topic') as keyof typeof MOCK_NEWS_DATABASE || 'trading'

  // Simulate AI/Network latency
  await new Promise(resolve => setTimeout(resolve, 600))

  // Try to fetch real news, fallback to mock
  const realNews = await fetchRealNews(topic)
  const data = realNews || MOCK_NEWS_DATABASE[topic]

  return NextResponse.json({
    status: 'success',
    topic,
    data
  })
}
