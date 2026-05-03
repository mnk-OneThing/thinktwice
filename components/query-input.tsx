'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import type { DecisionMode } from '@/lib/types'
import { ArrowRight, Search } from 'lucide-react'

interface QueryInputProps {
  mode: DecisionMode
  onSubmit: (query: string) => void
  disabled?: boolean
}

const placeholders: Record<DecisionMode, string> = {
  panic: 'e.g., "Fuel shortage in my city" or "Stock market crash rumors"',
  shopping: 'e.g., "iPhone 16 Pro Max" or "Nike Air Max sneakers"',
}

export function QueryInput({ mode, onSubmit, disabled }: QueryInputProps) {
  const [query, setQuery] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      onSubmit(query.trim())
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="flex items-center gap-3 p-2 bg-secondary/50 rounded-xl border border-border focus-within:border-accent transition-colors">
        <Search className="h-5 w-5 text-muted-foreground ml-2" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholders[mode]}
          disabled={disabled}
          className="flex-1 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 text-foreground placeholder:text-muted-foreground"
        />
        <Button
          type="submit"
          disabled={disabled || !query.trim()}
          className="bg-accent text-accent-foreground hover:bg-accent/90 px-6"
        >
          Analyze
          <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </form>
  )
}
