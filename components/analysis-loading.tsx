'use client'

import { Spinner } from '@/components/ui/spinner'
import { cn } from '@/lib/utils'

const loadingSteps = [
  'Verifying information sources...',
  'Analyzing market conditions...',
  'Detecting cognitive biases...',
  'Calculating urgency score...',
  'Generating recommendation...',
]

interface AnalysisLoadingProps {
  currentStep?: number
}

export function AnalysisLoading({ currentStep = 0 }: AnalysisLoadingProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 space-y-8">
      <div className="relative">
        <div className="absolute inset-0 bg-accent/20 blur-xl rounded-full" />
        <Spinner className="h-12 w-12 text-accent relative" />
      </div>

      <div className="text-center space-y-2">
        <h3 className="text-xl font-semibold text-foreground">
          Analyzing Decision
        </h3>
        <p className="text-muted-foreground max-w-sm">
          Our AI is evaluating multiple data sources and behavioral patterns
        </p>
      </div>

      <div className="w-full max-w-md space-y-3">
        {loadingSteps.map((step, index) => (
          <div
            key={step}
            className={cn(
              'flex items-center gap-3 p-3 rounded-lg transition-all duration-300',
              index < currentStep && 'bg-accent/10',
              index === currentStep && 'bg-secondary animate-pulse',
              index > currentStep && 'opacity-40'
            )}
          >
            <div
              className={cn(
                'h-2 w-2 rounded-full',
                index < currentStep && 'bg-accent',
                index === currentStep && 'bg-accent animate-pulse',
                index > currentStep && 'bg-muted-foreground'
              )}
            />
            <span
              className={cn(
                'text-sm',
                index <= currentStep ? 'text-foreground' : 'text-muted-foreground'
              )}
            >
              {step}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
