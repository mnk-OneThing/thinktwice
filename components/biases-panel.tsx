'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import type { CognitiveBias } from '@/lib/types'
import { Brain, AlertTriangle, Check } from 'lucide-react'

interface BiasesPanelProps {
  biases: CognitiveBias[]
}

export function BiasesPanel({ biases }: BiasesPanelProps) {
  const detectedBiases = biases.filter((b) => b.detected)
  const notDetectedBiases = biases.filter((b) => !b.detected)

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-foreground">
          <Brain className="h-5 w-5 text-accent" />
          Behavioral Insights
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {detectedBiases.length > 0 && (
          <div className="space-y-3">
            <p className="text-sm font-medium text-verdict-caution flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              Detected Biases
            </p>
            {detectedBiases.map((bias) => (
              <div
                key={bias.name}
                className="p-3 rounded-lg bg-verdict-caution/10 border border-verdict-caution/20"
              >
                <p className="font-medium text-foreground mb-1">{bias.name}</p>
                <p className="text-sm text-muted-foreground">{bias.description}</p>
              </div>
            ))}
          </div>
        )}

        {notDetectedBiases.length > 0 && (
          <div className="space-y-3">
            <p className="text-sm font-medium text-verdict-safe flex items-center gap-2">
              <Check className="h-4 w-4" />
              Not Detected
            </p>
            <div className="flex flex-wrap gap-2">
              {notDetectedBiases.map((bias) => (
                <span
                  key={bias.name}
                  className="px-3 py-1 rounded-full text-sm bg-secondary text-muted-foreground"
                >
                  {bias.name}
                </span>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
