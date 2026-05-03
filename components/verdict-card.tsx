'use client'

import { cn } from '@/lib/utils'
import type { Verdict } from '@/lib/types'
import { ShieldCheck, Clock, AlertCircle } from 'lucide-react'

interface VerdictCardProps {
  verdict: Verdict
  confidence: number
  reasoning: string[]
}

const verdictConfig: Record<
  Verdict,
  { label: string; icon: typeof ShieldCheck; colorClass: string; bgClass: string }
> = {
  DO_NOT_BUY: {
    label: 'DO NOT BUY',
    icon: ShieldCheck,
    colorClass: 'text-verdict-safe',
    bgClass: 'bg-verdict-safe/10 border-verdict-safe/30',
  },
  WAIT: {
    label: 'WAIT',
    icon: Clock,
    colorClass: 'text-verdict-caution',
    bgClass: 'bg-verdict-caution/10 border-verdict-caution/30',
  },
  BUY_NOW: {
    label: 'BUY NOW',
    icon: AlertCircle,
    colorClass: 'text-verdict-danger',
    bgClass: 'bg-verdict-danger/10 border-verdict-danger/30',
  },
}

export function VerdictCard({ verdict, confidence, reasoning }: VerdictCardProps) {
  const config = verdictConfig[verdict]
  const Icon = config.icon

  return (
    <div
      className={cn(
        'rounded-xl border-2 p-6 transition-all duration-300',
        config.bgClass
      )}
    >
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-4">
          <div
            className={cn(
              'p-3 rounded-full',
              config.bgClass
            )}
          >
            <Icon className={cn('h-8 w-8', config.colorClass)} />
          </div>
          <div>
            <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">
              Decision
            </p>
            <h2 className={cn('text-3xl font-bold', config.colorClass)}>
              {config.label}
            </h2>
          </div>
        </div>

        <div className="text-right">
          <p className="text-sm text-muted-foreground mb-1">Confidence</p>
          <p className={cn('text-2xl font-bold', config.colorClass)}>
            {Math.round(confidence)}%
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
          Reasoning
        </h3>
        <ul className="space-y-2">
          {reasoning.map((reason, index) => (
            <li
              key={index}
              className="flex items-start gap-3 text-foreground"
            >
              <span className={cn('mt-1.5 h-1.5 w-1.5 rounded-full flex-shrink-0', config.colorClass.replace('text-', 'bg-'))} />
              <span>{reason}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
