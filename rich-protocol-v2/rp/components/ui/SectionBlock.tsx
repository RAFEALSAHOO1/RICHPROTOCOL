import { type ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SectionBlockProps {
  children:   ReactNode
  tag?:       string
  className?: string
  bordered?:  boolean
  gold?:      boolean   // gold border accent
}

export default function SectionBlock({
  children,
  tag,
  className = '',
  bordered  = true,
  gold      = false,
}: SectionBlockProps) {
  return (
    <div
      className={cn(
        'relative group',
        bordered && cn(
          'watermorphism clip-tr transition-all duration-700',
          gold ? 'border-gold/30 shadow-[0_0_40px_rgba(255,215,0,0.03)]' : 'border-border/60',
          'px-7 py-8 sm:px-10 sm:py-10',
          'hover:border-white/20 hover:shadow-[0_12px_45px_0_rgba(255,215,0,0.05)]'
        ),
        className,
      )}
    >
      {tag && (
        <span
          className="
            absolute -top-[10px] left-8
            section-tag bg-black px-3 py-0.5
            border border-border/40 clip-tr-xs
            transition-all duration-300 group-hover:border-gold/40 group-hover:text-gold
          "
        >
          {tag}
        </span>
      )}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}
