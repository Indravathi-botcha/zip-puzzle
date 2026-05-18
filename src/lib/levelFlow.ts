import type { Difficulty } from '../types'

/** Repeating cycle: 3 easy → 2 medium → 1 easy → 1 hard */
export const LEVEL_CYCLE: Difficulty[] = [
  'easy',
  'easy',
  'easy',
  'medium',
  'medium',
  'easy',
  'hard',
]

const HARDNESS_LABEL: Record<Difficulty, string> = {
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Hard',
}

export function getDifficultyForLevel(level: number): Difficulty {
  return LEVEL_CYCLE[(level - 1) % LEVEL_CYCLE.length]
}

export function getHardnessLabel(difficulty: Difficulty): string {
  return HARDNESS_LABEL[difficulty]
}

const LEVEL_KEY = 'zippath_level'

export function loadLevel(): number {
  try {
    const n = parseInt(localStorage.getItem(LEVEL_KEY) ?? '1', 10)
    return Number.isFinite(n) && n >= 1 ? n : 1
  } catch {
    return 1
  }
}

export function saveLevel(level: number): void {
  localStorage.setItem(LEVEL_KEY, String(Math.max(1, level)))
}
