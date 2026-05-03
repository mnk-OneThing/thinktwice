'use client'

import { cn } from '@/lib/utils'

interface ConfidenceBarProps {
  value: number
  label: string
  colorClass?: string
}

export function ConfidenceBar({
  value,
  label,
  colorClass = 'bg-accent',
}: ConfidenceBarProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-medium text-foreground">{Math.round(value)}%</span>
      </div>
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <div
          className={cn('h-full rounded-full transition-all duration-500', colorClass)}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  )
}
