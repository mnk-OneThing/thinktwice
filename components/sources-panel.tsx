'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import type { Source } from '@/lib/types'
import { FileText, ExternalLink, Clock } from 'lucide-react'

interface SourcesPanelProps {
  sources: Source[]
}

const relevanceColors: Record<Source['relevance'], string> = {
  high: 'bg-verdict-safe/20 text-verdict-safe border-verdict-safe/30',
  medium: 'bg-verdict-caution/20 text-verdict-caution border-verdict-caution/30',
  low: 'bg-muted text-muted-foreground border-border',
}

export function SourcesPanel({ sources }: SourcesPanelProps) {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-foreground">
          <FileText className="h-5 w-5 text-accent" />
          Data Sources
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {sources.map((source, index) => (
          <div
            key={index}
            className="p-3 rounded-lg bg-secondary/50 border border-border hover:border-muted-foreground transition-colors"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-medium text-foreground truncate">
                    {source.title}
                  </p>
                  {source.url && (
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:text-accent/80 flex-shrink-0"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  <span>{source.timestamp}</span>
                </div>
              </div>
              <Badge
                variant="outline"
                className={cn('flex-shrink-0', relevanceColors[source.relevance])}
              >
                {source.relevance}
              </Badge>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
