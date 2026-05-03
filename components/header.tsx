'use client'

import { Brain } from 'lucide-react'

export function Header() {
  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-accent/10">
            <Brain className="h-6 w-6 text-accent" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">ThinkTwice AI</h1>
            <p className="text-xs text-muted-foreground">
              Smart Decision Engine
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}
