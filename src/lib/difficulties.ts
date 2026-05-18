import type { DifficultyConfig } from '../types'

export const DIFFICULTIES: DifficultyConfig[] = [
  { id: 'easy', label: 'Easy', size: 5, dotCount: 5 },
  { id: 'medium', label: 'Medium', size: 6, dotCount: 6 },
  { id: 'hard', label: 'Hard', size: 7, dotCount: 8 },
]

export function getDifficultyConfig(id: string): DifficultyConfig {
  return DIFFICULTIES.find((d) => d.id === id) ?? DIFFICULTIES[0]
}
