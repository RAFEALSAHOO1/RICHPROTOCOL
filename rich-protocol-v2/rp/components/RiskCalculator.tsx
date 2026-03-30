'use client'

import { useState, type FormEvent } from 'react'
import SectionBlock from '@/components/ui/SectionBlock'
import { formatUSD, formatDecimal } from '@/lib/utils'
import { trackEvent } from '@/lib/tracking'

interface Result {
  riskAmount:   number
  positionSize: number | null
  riskPerUnit:  number | null
}

const INPUT_CLASS = `
  w-full bg-[#080808]/60 border border-white/10 text-white font-mono text-sm
  px-5 py-4 outline-none
  placeholder:text-dim-3
  focus:border-gold focus:bg-gold/[0.02]
  transition-all duration-300 clip-tr-xs
`

const LABEL_CLASS = 'block font-mono text-[10px] text-dim-2 uppercase tracking-[0.3em] mb-3'

export default function RiskCalculator() {
  const [accountSize,  setAccountSize]  = useState('')
  const [riskPct,      setRiskPct]      = useState('')
  const [entryPrice,   setEntryPrice]   = useState('')
  const [stopLoss,     setStopLoss]     = useState('')
  const [result,       setResult]       = useState<Result | null>(null)
  const [error,        setError]        = useState('')

  function calculate(e: FormEvent) {
    e.preventDefault()
    setError('')
    // setResult(null) // Don't clear immediately for better UX transition

    const account = parseFloat(accountSize)
    const risk    = parseFloat(riskPct)
    const entry   = parseFloat(entryPrice)
    const stop    = parseFloat(stopLoss)

    // Validation
    if (!account || account <= 0) { setError('Enter a valid account size.'); return }
    if (!risk    || risk <= 0)    { setError('Enter a valid risk percentage.'); return }
    if (risk > 100)               { setError('Risk % cannot exceed 100.'); return }

    const riskAmount = (account * risk) / 100

    // Position sizing only possible if entry + stop provided
    if (entryPrice && stopLoss) {
      if (!entry || entry <= 0 || !stop || stop <= 0) {
        setError('Entry and stop loss must be positive numbers.')
        return
      }
      const riskPerUnit = Math.abs(entry - stop)
      if (riskPerUnit === 0) { setError('Entry and stop loss cannot be equal.'); return }
      const positionSize = riskAmount / riskPerUnit
      setResult({ riskAmount, positionSize, riskPerUnit })

      // Fire tracking event
      trackEvent({
        event: 'CALCULATION_EXECUTED',
        metadata: {
          account,
          risk,
          entry,
          stop,
          result: positionSize
        }
      })
    } else {
      setResult({ riskAmount, positionSize: null, riskPerUnit: null })
    }
  }

  function reset() {
    setAccountSize('')
    setRiskPct('')
    setEntryPrice('')
    setStopLoss('')
    setResult(null)
    setError('')
  }

  return (
    <SectionBlock tag="RISK CALCULATOR // v1.0" gold className="mt-8">
      <form onSubmit={calculate} noValidate className="relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-6">

          {/* Account Size */}
          <div className="group">
            <label className={LABEL_CLASS}>
              <span className="text-gold/40 mr-2">01</span>
              Account Size (USD)
            </label>
            <input
              type="number"
              value={accountSize}
              onChange={e => setAccountSize(e.target.value)}
              placeholder="e.g. 50,000"
              min="0"
              className={INPUT_CLASS}
            />
          </div>

          {/* Risk % */}
          <div className="group">
            <label className={LABEL_CLASS}>
              <span className="text-gold/40 mr-2">02</span>
              Risk Profile (%)
            </label>
            <input
              type="number"
              value={riskPct}
              onChange={e => setRiskPct(e.target.value)}
              placeholder="1.0"
              min="0.01"
              max="100"
              step="0.1"
              className={INPUT_CLASS}
            />
          </div>

          {/* Entry Price */}
          <div className="group">
            <label className={LABEL_CLASS}>
              <span className="text-gold/40 mr-2">03</span>
              Entry Price
            </label>
            <input
              type="number"
              value={entryPrice}
              onChange={e => setEntryPrice(e.target.value)}
              placeholder="Optional"
              min="0"
              className={INPUT_CLASS}
            />
          </div>

          {/* Stop Loss */}
          <div className="group">
            <label className={LABEL_CLASS}>
              <span className="text-gold/40 mr-2">04</span>
              Stop Loss
            </label>
            <input
              type="number"
              value={stopLoss}
              onChange={e => setStopLoss(e.target.value)}
              placeholder="Optional"
              min="0"
              className={INPUT_CLASS}
            />
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mt-6 flex items-center gap-3 text-red-400 bg-red-400/5 border border-red-400/20 px-4 py-3 clip-tr-xs animate-in fade-in slide-in-from-top-1 duration-300">
            <span className="font-mono text-xs">⚠ ERROR:</span>
            <p className="font-mono text-xs tracking-wide">{error}</p>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 mt-10">
          <button
            type="submit"
            className="
              flex-[2] bg-gold text-black font-heading text-lg tracking-[0.3em] uppercase
              px-10 py-5 clip-tr transition-all duration-500
              hover:bg-[#FFF280] shadow-[0_0_30px_rgba(255,215,0,0.15)]
              active:scale-[0.98]
            "
          >
            EXECUTE CALCULATION
          </button>
          <button
            type="button"
            onClick={reset}
            className="
              flex-1 px-8 py-5 border border-white/10 text-dim-2 font-heading text-sm uppercase
              tracking-[0.2em] clip-tr-xs transition-all duration-300
              hover:border-white/20 hover:text-white active:scale-[0.98]
            "
          >
            RESET
          </button>
        </div>
      </form>

      {/* Output */}
      {result && (
        <div className="mt-12 border-t border-white/5 pt-10 animate-in fade-in duration-700">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/20" />
            <p className="section-tag text-gold !font-bold">SYSTEM OUTPUT</p>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/20" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <Stat label="Capital at Risk" value={formatUSD(result.riskAmount)} highlight />

            {result.positionSize !== null && (
              <>
                <Stat
                  label="Precise Position Size"
                  value={formatDecimal(result.positionSize)}
                />
                <Stat
                  label="Risk Unit Delta"
                  value={formatUSD(result.riskPerUnit ?? 0)}
                />
              </>
            )}
          </div>

          <div className="mt-10 bg-white/[0.02] border border-white/5 p-4 flex items-center gap-4 clip-tr-xs">
            <div className="w-1.5 h-1.5 bg-gold animate-pulse rounded-full" />
            <p className="font-mono text-[9px] text-dim-3 uppercase tracking-widest leading-none">
              Parameters verified. Adhere to risk constraints.
            </p>
          </div>
        </div>
      )}
    </SectionBlock>
  )
}

function Stat({
  label,
  value,
  highlight = false,
}: {
  label: string
  value: string
  highlight?: boolean
}) {
  return (
    <div>
      <p className="font-mono text-2xs text-dim-2 uppercase tracking-widest mb-1">{label}</p>
      <p className={`font-heading text-4xl ${highlight ? 'text-gold gold-glow' : 'text-white'}`}>
        {value}
      </p>
    </div>
  )
}
