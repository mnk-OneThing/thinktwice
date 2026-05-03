import { generateText, Output } from 'ai'
import { z } from 'zod'
import type { DecisionMode, DecisionResult, Verdict } from '@/lib/types'

const decisionSchema = z.object({
  verdict: z.enum(['DO_NOT_BUY', 'WAIT', 'BUY_NOW']).describe('The final decision verdict'),
  confidence: z.number().min(0).max(100).describe('Confidence level in the decision (0-100)'),
  reasoning: z.array(z.string()).describe('Array of bullet point reasons for the verdict'),
  signals: z.array(
    z.object({
      name: z.string().describe('Name of the signal'),
      value: z.number().min(0).describe('Current value of the signal'),
      maxValue: z.number().min(1).describe('Maximum possible value for this signal'),
      description: z.string().describe('Brief description of what this signal measures'),
    })
  ),
  biases: z.array(
    z.object({
      name: z.string().describe('Name of the cognitive bias'),
      description: z.string().describe('Explanation of how this bias might be affecting the decision'),
      detected: z.boolean().describe('Whether this bias was detected in the user responses'),
    })
  ),
  sources: z.array(
    z.object({
      title: z.string().describe('Title of the data source'),
      url: z.string().nullable().describe('URL if available'),
      timestamp: z.string().describe('When the data was retrieved or relevant'),
      relevance: z.enum(['high', 'medium', 'low']).describe('How relevant this source is'),
    })
  ),
})

function buildPrompt(mode: DecisionMode, query: string, answers: Record<string, string>): string {
  const answersList = Object.entries(answers)
    .map(([key, value]) => `- ${key}: ${value}`)
    .join('\n')

  if (mode === 'panic') {
    return `You are a rational decision-making AI that helps people avoid panic-driven purchases. Analyze this situation:

SITUATION: "${query}"

USER CONTEXT:
${answersList}

Your task:
1. Evaluate if this is a genuine emergency or panic-driven
2. Assess the truth of the claims (assume moderate skepticism)
3. Consider if the user has adequate supplies
4. Identify any cognitive biases at play
5. Provide a clear verdict: DO_NOT_BUY (green - don't panic buy), WAIT (yellow - monitor situation), or BUY_NOW (red - legitimate need)

For panic situations:
- DO_NOT_BUY means the situation is likely exaggerated or false
- WAIT means there may be some truth but no immediate action needed
- BUY_NOW means there is legitimate urgency

Include signals for: Truth Score, Urgency Level, Personal Need Score, and any relevant metrics.
Include common biases like: Herd Mentality, Scarcity Bias, Social Pressure, Confirmation Bias.
Include plausible source references (news outlets, government sources, etc.) with recent timestamps.`
  }

  return `You are a rational shopping advisor AI that helps people avoid impulse purchases. Analyze this purchase decision:

PRODUCT/ITEM: "${query}"

USER CONTEXT:
${answersList}

Your task:
1. Evaluate if this is a genuine need or want
2. Assess the timing of the purchase
3. Consider budget implications
4. Identify any cognitive biases at play
5. Provide a clear verdict: DO_NOT_BUY (green - skip this purchase), WAIT (yellow - delay decision), or BUY_NOW (red - good time to purchase)

For shopping decisions:
- DO_NOT_BUY means this is likely an impulse or unnecessary purchase
- WAIT means consider waiting for better price/timing or more research
- BUY_NOW means this appears to be a well-considered, appropriate purchase

Include signals for: Need Score, Value Score, Impulse Risk, Budget Fit.
Include common biases like: Impulse Buying, FOMO, Social Comparison, Anchoring Bias.
Include plausible source references (price trackers, review sites, etc.) with recent timestamps.`
}

export async function POST(req: Request) {
  try {
    const { mode, query, answers } = await req.json() as {
      mode: DecisionMode
      query: string
      answers: Record<string, string>
    }

    if (!mode || !query) {
      return Response.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const prompt = buildPrompt(mode, query, answers || {})

    const { output } = await generateText({
      model: 'anthropic/claude-sonnet-4.6',
      output: Output.object({
        schema: decisionSchema,
      }),
      prompt,
    })

    // Transform nullable url to optional string
    const result: DecisionResult = {
      verdict: output.verdict as Verdict,
      confidence: output.confidence,
      reasoning: output.reasoning,
      signals: output.signals,
      biases: output.biases,
      sources: output.sources.map((s) => ({
        ...s,
        url: s.url ?? undefined,
        relevance: s.relevance as 'high' | 'medium' | 'low',
      })),
    }

    return Response.json(result)
  } catch (error) {
    console.error('Analysis error:', error)
    return Response.json(
      { error: 'Failed to analyze decision' },
      { status: 500 }
    )
  }
}
