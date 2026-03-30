'use client'

import { useState, useEffect } from 'react'

export interface CryptoTick {
  symbol: string
  price: number
  volume: number
  changePercent: number
  high: number
  low: number
  lastUpdate: number
}

/**
 * RPC Live Data Integration: Binance WebSocket Hook
 * Completely strips local mock data and substitutes the protocol
 * with massive live-streaming structural integrity. 
 */
export function useBinanceStream(symbols: string[] = ['btcusdt', 'ethusdt', 'solusdt']) {
  const [ticks, setTicks] = useState<Record<string, CryptoTick>>({})
  const [isConnected, setIsConnected] = useState(false)

  useEffect(() => {
    // Generate the multi-stream payload URL
    const streams = symbols.map(s => `${s.toLowerCase()}@ticker`).join('/')
    const wsUrl = `wss://stream.binance.com:9443/ws/${streams}`
    
    let ws: WebSocket | null = null
    let reconnectTimeout: NodeJS.Timeout

    const connect = () => {
      ws = new WebSocket(wsUrl)

      ws.onopen = () => {
        setIsConnected(true)
        console.log(`[RPC-Engine] Secured Live WebSocket Connection: ${wsUrl}`)
      }

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data)
          
          // Data routing based on stream type (standardize to lower latency memory maps)
          if (data.s && data.c) {
            setTicks(prev => ({
              ...prev,
              [data.s]: {
                symbol: data.s,
                price: parseFloat(data.c),         // Current closing price
                volume: parseFloat(data.v),        // 24h volume
                changePercent: parseFloat(data.P), // 24h price change percent
                high: parseFloat(data.h),          // 24h high
                low: parseFloat(data.l),           // 24h low
                lastUpdate: Date.now()
              }
            }))
          }
        } catch (error) {
          console.error('[RPC-Engine] Stream Parse Failure: ', error)
        }
      }

      ws.onclose = () => {
        setIsConnected(false)
        console.warn('[RPC-Engine] Connection Dropped. Re-establishing secure handshake in 3000ms...')
        reconnectTimeout = setTimeout(connect, 3000)
      }

      ws.onerror = (err) => {
        console.error('[RPC-Engine] WebSocket Protocol Error: ', err)
        if (ws) ws.close()
      }
    }

    connect()

    return () => {
      if (ws) {
        ws.onclose = null // Prevent reconnect on deliberate unmount
        ws.close()
      }
      clearTimeout(reconnectTimeout)
    }
  }, [symbols.join(',')])

  return { ticks, isConnected }
}
