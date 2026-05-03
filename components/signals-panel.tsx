'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ConfidenceBar } from './confidence-bar'
import type { SignalScore } from '@/lib/types'
import { Activity } from 'lucide-react'

interface SignalsPanelProps {
  signals: SignalScore[]
}

const signalColors: Record<string, string> = {
  truth: 'bg-verdict-safe',
  urgency: 'bg-verdict-caution',
  need: 'bg-chart-4',
  impulse: 'bg-verdict-danger',
  value: 'bg-accent',
}

export function SignalsPanel({ signals }: SignalsPanelProps) {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-foreground">
          <Activity className="h-5 w-5 text-accent" />
          Signal Breakdown
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {signals.map((signal) => (
          <ConfidenceBar
            key={signal.name}
            label={signal.name}
            value={(signal.value / signal.maxValue) * 100}
            colorClass={signalColors[signal.name.toLowerCase().split(' ')[0]] || 'bg-accent'}
          />
        ))}
      </CardContent>
    </Card>
  )
}
