export type Difficulty = 'easy' | 'medium' | 'hard'

export interface DifficultyConfig {
  id: Difficulty
  label: string
  size: number
  dotCount: number
}

export interface Cell {
  row: number
  col: number
}

export interface Puzzle {
  size: number
  dots: Map<string, number>
  solutionPath: Cell[]
  dotCount: number
}

export interface GameState {
  path: Cell[]
  nextDot: number
  started: boolean
  won: boolean
}

export type Tab = 'play' | 'daily'

export interface UserProgress {
  date: string
  puzzlesPlayed: number
  adUnlocks: number
  hintsUsed: number
  dailyCompleted: boolean
}
