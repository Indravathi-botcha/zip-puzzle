import type { DifficultyConfig, Puzzle } from '../types'
import { generatePuzzle, hashDateSeed } from './puzzleGenerator'

const DAILY_CONFIG: DifficultyConfig = {
  id: 'medium',
  label: 'Daily',
  size: 6,
  dotCount: 6,
}

export function getDailyDateKey(): string {
  return new Date().toISOString().slice(0, 10)
}

export function generateDailyPuzzle(): Puzzle | null {
  const dateKey = getDailyDateKey()
  const seed = hashDateSeed(`zippath-daily-${dateKey}`)
  return generatePuzzle(DAILY_CONFIG.size, DAILY_CONFIG.dotCount, seed)
}

export { DAILY_CONFIG }
