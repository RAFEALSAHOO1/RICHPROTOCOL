import Link from 'next/link'
import { type ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'gold' | 'outline' | 'ghost'
type Size    = 'sm' | 'md' | 'lg' | 'xl'

interface ButtonProps {
  children:    ReactNode
  href?:       string
  onClick?:    () => void
  variant?:    Variant
  size?:       Size
  className?:  string
  fullWidth?:  boolean
  external?:   boolean
  pulse?:      boolean
  disabled?:   boolean
}

const SIZES: Record<Size, string> = {
  sm: 'text-[10px] px-5 py-2.5',
  md: 'text-xs px-8 py-3.5',
  lg: 'text-sm px-10 py-4.5',
  xl: 'text-base px-12 py-5.5',
}

const VARIANTS: Record<Variant, string> = {
  gold: cn(
    'bg-liquid-gold bg-[length:200%_auto] text-black clip-tr',
    'shadow-[0_0_20px_rgba(255,215,0,0.15)] hover:shadow-[0_0_50px_rgba(255,215,0,0.4)]',
    'hover:animate-liquid-flow',
    'active:scale-[0.98]',
  ),
  outline: cn(
    'watermorphism text-gold clip-tr-sm',
    'hover:border-gold/60 hover:text-white',
    'active:scale-[0.98]',
  ),
  ghost: cn(
    'bg-transparent text-dim-2 border border-border/60 clip-tr-xs',
    'hover:border-gold/60 hover:text-gold',
    'active:scale-[0.98]',
  ),
}

export default function Button({
  children,
  href,
  onClick,
  variant   = 'gold',
  size      = 'md',
  className = '',
  fullWidth = false,
  external  = false,
  pulse     = false,
  disabled  = false,
}: ButtonProps) {
  const base = cn(
    'relative inline-flex items-center justify-center overflow-hidden',
    'font-heading tracking-[0.25em] uppercase',
    'transition-all duration-500 cubic-bezier(0.16, 1, 0.3, 1)',
    'cursor-pointer select-none',
    fullWidth && 'w-full',
    pulse && 'animate-glow-pulse',
    disabled && 'opacity-30 pointer-events-none',
    SIZES[size],
    VARIANTS[variant],
    className,
  )

  const inner = (
    <>
      <span className="relative z-10">{children}</span>
      {/* Liquid Shimmer Effect */}
      {variant === 'gold' && !disabled && (
        <span className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-[100%] animate-[shimmer_2s_infinite] mix-blend-overlay pointer-events-none" />
      )}
    </>
  )

  if (href && !disabled) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={base}>
          {inner}
        </a>
      )
    }
    return <Link href={href} className={base}>{inner}</Link>
  }

  return (
    <button onClick={onClick} disabled={disabled} className={base}>
      {inner}
    </button>
  )
}
