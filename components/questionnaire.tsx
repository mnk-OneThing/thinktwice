'use client'

import { cn } from '@/lib/utils'
import type { Question } from '@/lib/types'

interface QuestionnaireProps {
  questions: Question[]
  answers: Record<string, string>
  onAnswer: (questionId: string, value: string) => void
  currentIndex: number
}

export function Questionnaire({
  questions,
  answers,
  onAnswer,
  currentIndex,
}: QuestionnaireProps) {
  const currentQuestion = questions[currentIndex]

  if (!currentQuestion) return null

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <span>Question {currentIndex + 1} of {questions.length}</span>
        <div className="flex-1 h-1 bg-secondary rounded-full overflow-hidden">
          <div
            className="h-full bg-accent transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <h3 className="text-xl font-medium text-foreground">
        {currentQuestion.text}
      </h3>

      <div className="grid gap-3">
        {currentQuestion.options.map((option) => (
          <button
            key={option.value}
            onClick={() => onAnswer(currentQuestion.id, option.value)}
            className={cn(
              'w-full p-4 text-left rounded-lg border transition-all duration-200',
              answers[currentQuestion.id] === option.value
                ? 'border-accent bg-accent/10 text-foreground'
                : 'border-border bg-card hover:border-muted-foreground text-foreground'
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}
