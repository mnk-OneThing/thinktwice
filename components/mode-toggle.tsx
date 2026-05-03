'use client'

import { cn } from '@/lib/utils'
import type { DecisionMode } from '@/lib/types'
import { AlertTriangle, ShoppingBag } from 'lucide-react'

interface ModeToggleProps {
  mode: DecisionMode
  onModeChange: (mode: DecisionMode) => void
  disabled?: boolean
}

export function ModeToggle({ mode, onModeChange, disabled }: ModeToggleProps) {
  return (
    <div className="flex items-center gap-2 p-1 bg-secondary rounded-lg">
      <button
        onClick={() => onModeChange('panic')}
        disabled={disabled}
        className={cn(
          'flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200',
          mode === 'panic'
            ? 'bg-card text-foreground shadow-sm'
            : 'text-muted-foreground hover:text-foreground',
          disabled && 'opacity-50 cursor-not-allowed'
        )}
      >
        <AlertTriangle className="h-4 w-4" />
        Panic Mode
      </button>
      <button
        onClick={() => onModeChange('shopping')}
        disabled={disabled}
        className={cn(
          'flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200',
          mode === 'shopping'
            ? 'bg-card text-foreground shadow-sm'
            : 'text-muted-foreground hover:text-foreground',
          disabled && 'opacity-50 cursor-not-allowed'
        )}
      >
        <ShoppingBag className="h-4 w-4" />
        Shopping Mode
      </button>
    </div>
  )
}
