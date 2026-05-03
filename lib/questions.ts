import type { Question, DecisionMode } from './types'

export const panicQuestions: Question[] = [
  {
    id: 'source',
    text: 'Where did you hear about this situation?',
    options: [
      { label: 'Official news source or government announcement', value: 'official' },
      { label: 'Social media or messaging apps', value: 'social' },
      { label: 'Friends or family told me', value: 'personal' },
      { label: 'Multiple sources confirming', value: 'multiple' },
    ],
  },
  {
    id: 'timeline',
    text: 'When do you believe this situation will impact you?',
    options: [
      { label: 'Immediately (within hours)', value: 'immediate' },
      { label: 'Within the next few days', value: 'days' },
      { label: 'Within the next week or more', value: 'week' },
      { label: 'Not sure about the timeline', value: 'unsure' },
    ],
  },
  {
    id: 'current_supply',
    text: 'What is your current supply situation?',
    options: [
      { label: 'I have no reserves at all', value: 'none' },
      { label: 'I have some, but not enough for a week', value: 'low' },
      { label: 'I have enough for 1-2 weeks', value: 'moderate' },
      { label: 'I have plenty in stock', value: 'plenty' },
    ],
  },
  {
    id: 'others_action',
    text: 'Are others around you taking similar action?',
    options: [
      { label: 'Yes, everyone is rushing to buy', value: 'mass' },
      { label: 'Some people are, but not everyone', value: 'some' },
      { label: 'Not really, it seems normal', value: 'normal' },
      { label: 'I am the only one concerned', value: 'alone' },
    ],
  },
]

export const shoppingQuestions: Question[] = [
  {
    id: 'need_type',
    text: 'How would you classify this purchase?',
    options: [
      { label: 'Essential - I need it for daily life', value: 'essential' },
      { label: 'Useful - It would improve my life', value: 'useful' },
      { label: 'Nice to have - I want it', value: 'want' },
      { label: 'Impulse - Just saw it and want it', value: 'impulse' },
    ],
  },
  {
    id: 'research',
    text: 'How much research have you done?',
    options: [
      { label: 'Extensive research over weeks/months', value: 'extensive' },
      { label: 'Some research in the past few days', value: 'some' },
      { label: 'Quick search before deciding', value: 'minimal' },
      { label: 'None - just saw it and want to buy', value: 'none' },
    ],
  },
  {
    id: 'budget',
    text: 'How does this fit your budget?',
    options: [
      { label: 'Well within budget, no impact', value: 'comfortable' },
      { label: 'Affordable but will need to adjust spending', value: 'manageable' },
      { label: 'Stretch purchase - will impact other spending', value: 'stretch' },
      { label: 'Outside budget - would need credit/loans', value: 'credit' },
    ],
  },
  {
    id: 'urgency',
    text: 'Why are you considering buying now?',
    options: [
      { label: 'No rush - planned purchase', value: 'planned' },
      { label: 'Sale or discount ending soon', value: 'sale' },
      { label: 'Fear of missing out or low stock', value: 'fomo' },
      { label: 'Saw someone else with it', value: 'social' },
    ],
  },
  {
    id: 'alternatives',
    text: 'Have you considered alternatives?',
    options: [
      { label: 'Yes, compared multiple options thoroughly', value: 'thorough' },
      { label: 'Looked at a few alternatives', value: 'some' },
      { label: 'Only focused on this specific item', value: 'focused' },
      { label: 'This is the only option I know', value: 'single' },
    ],
  },
]

export function getQuestionsForMode(mode: DecisionMode): Question[] {
  return mode === 'panic' ? panicQuestions : shoppingQuestions
}
