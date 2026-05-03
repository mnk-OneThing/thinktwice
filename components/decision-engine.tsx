'use client'

import { useState, useEffect } from 'react'
import { ModeToggle } from './mode-toggle'
import { QueryInput } from './query-input'
import { Questionnaire } from './questionnaire'
import { VerdictCard } from './verdict-card'
import { SignalsPanel } from './signals-panel'
import { BiasesPanel } from './biases-panel'
import { SourcesPanel } from './sources-panel'
import { AnalysisLoading } from './analysis-loading'
import { Button } from '@/components/ui/button'
import { getQuestionsForMode } from '@/lib/questions'
import type { DecisionMode, DecisionResult, Question } from '@/lib/types'
import { RotateCcw } from 'lucide-react'

type Stage = 'input' | 'questions' | 'analyzing' | 'result'

export function DecisionEngine() {
  const [mode, setMode] = useState<DecisionMode>('shopping')
  const [query, setQuery] = useState('')
  const [stage, setStage] = useState<Stage>('input')
  const [questions, setQuestions] = useState<Question[]>([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [result, setResult] = useState<DecisionResult | null>(null)
  const [loadingStep, setLoadingStep] = useState(0)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setQuestions(getQuestionsForMode(mode))
  }, [mode])

  const handleQuerySubmit = (q: string) => {
    setQuery(q)
    setStage('questions')
    setCurrentQuestionIndex(0)
    setAnswers({})
  }

  const handleAnswer = (questionId: string, value: string) => {
    const newAnswers = { ...answers, [questionId]: value }
    setAnswers(newAnswers)

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    } else {
      startAnalysis(newAnswers)
    }
  }

  const startAnalysis = async (finalAnswers: Record<string, string>) => {
    setStage('analyzing')
    setLoadingStep(0)
    setError(null)

    // Simulate loading steps
    const stepInterval = setInterval(() => {
      setLoadingStep((prev) => {
        if (prev < 4) return prev + 1
        return prev
      })
    }, 800)

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode,
          query,
          answers: finalAnswers,
        }),
      })

      if (!response.ok) {
        throw new Error('Analysis failed')
      }

      const data = await response.json()
      clearInterval(stepInterval)
      setResult(data)
      setStage('result')
    } catch (err) {
      clearInterval(stepInterval)
      setError('Failed to analyze. Please try again.')
      setStage('input')
    }
  }

  const reset = () => {
    setQuery('')
    setStage('input')
    setCurrentQuestionIndex(0)
    setAnswers({})
    setResult(null)
    setError(null)
  }

  const handleModeChange = (newMode: DecisionMode) => {
    setMode(newMode)
    reset()
  }

  return (
    <div className="space-y-8">
      {/* Header Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <ModeToggle
          mode={mode}
          onModeChange={handleModeChange}
          disabled={stage === 'analyzing'}
        />
        {stage !== 'input' && (
          <Button
            variant="outline"
            onClick={reset}
            disabled={stage === 'analyzing'}
            className="text-muted-foreground hover:text-foreground"
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            Start Over
          </Button>
        )}
      </div>

      {/* Mode Description */}
      {stage === 'input' && (
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-semibold text-foreground">
            {mode === 'panic'
              ? 'Verify Before You Panic Buy'
              : 'Think Before You Shop'}
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            {mode === 'panic'
              ? 'Enter a rumor or situation you\'ve heard about to verify its truth and assess if action is needed.'
              : 'Enter a product you\'re considering to analyze if it\'s a smart purchase or an impulse buy.'}
          </p>
        </div>
      )}

      {/* Error Display */}
      {error && (
        <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/30 text-destructive text-center">
          {error}
        </div>
      )}

      {/* Input Stage */}
      {stage === 'input' && (
        <QueryInput
          mode={mode}
          onSubmit={handleQuerySubmit}
          disabled={false}
        />
      )}

      {/* Query Display */}
      {stage !== 'input' && (
        <div className="p-4 rounded-lg bg-secondary/50 border border-border">
          <p className="text-sm text-muted-foreground mb-1">Analyzing</p>
          <p className="text-lg font-medium text-foreground">{query}</p>
        </div>
      )}

      {/* Questions Stage */}
      {stage === 'questions' && (
        <div className="bg-card rounded-xl border border-border p-6">
          <Questionnaire
            questions={questions}
            answers={answers}
            onAnswer={handleAnswer}
            currentIndex={currentQuestionIndex}
          />
        </div>
      )}

      {/* Analyzing Stage */}
      {stage === 'analyzing' && (
        <div className="bg-card rounded-xl border border-border p-6">
          <AnalysisLoading currentStep={loadingStep} />
        </div>
      )}

      {/* Result Stage */}
      {stage === 'result' && result && (
        <div className="space-y-6">
          <VerdictCard
            verdict={result.verdict}
            confidence={result.confidence}
            reasoning={result.reasoning}
          />

          <div className="grid md:grid-cols-2 gap-6">
            <SignalsPanel signals={result.signals} />
            <BiasesPanel biases={result.biases} />
          </div>

          <SourcesPanel sources={result.sources} />
        </div>
      )}
    </div>
  )
}
