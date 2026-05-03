export type DecisionMode = 'panic' | 'shopping'

export type Verdict = 'DO_NOT_BUY' | 'WAIT' | 'BUY_NOW'

export interface SignalScore {
  name: string
  value: number
  maxValue: number
  description: string
}

export interface CognitiveBias {
  name: string
  description: string
  detected: boolean
}

export interface Source {
  title: string
  url?: string
  timestamp: string
  relevance: 'high' | 'medium' | 'low'
}

export interface DecisionResult {
  verdict: Verdict
  confidence: number
  reasoning: string[]
  signals: SignalScore[]
  biases: CognitiveBias[]
  sources: Source[]
}

export interface Question {
  id: string
  text: string
  options: { label: string; value: string }[]
}

export interface AnalysisState {
  mode: DecisionMode
  query: string
  answers: Record<string, string>
  isAnalyzing: boolean
  result: DecisionResult | null
  error: string | null
}
