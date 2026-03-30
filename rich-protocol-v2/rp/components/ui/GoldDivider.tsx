import { cn } from '@/lib/utils'

interface GoldDividerProps {
  className?: string
  dim?: boolean
}

export default function GoldDivider({ className = '', dim = false }: GoldDividerProps) {
  return (
    <div
      className={cn(
        'h-px w-full',
        dim
          ? 'bg-gradient-to-r from-transparent via-border to-transparent'
          : 'bg-gradient-to-r from-transparent via-gold to-transparent',
        className,
      )}
    />
  )
}
