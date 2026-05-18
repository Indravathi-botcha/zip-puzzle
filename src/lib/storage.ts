import type { UserProgress } from '../types'

const PROGRESS_KEY = 'zippath_progress'
const FREE_PUZZLES_PER_DAY = 3
const FREE_HINTS_PER_DAY = 3

function todayStr(): string {
  return new Date().toISOString().slice(0, 10)
}

function defaultProgress(): UserProgress {
  return {
    date: todayStr(),
    puzzlesPlayed: 0,
    adUnlocks: 0,
    hintsUsed: 0,
    dailyCompleted: false,
  }
}

export function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY)
    if (!raw) return defaultProgress()
    const data = JSON.parse(raw) as UserProgress
    if (data.date !== todayStr()) return defaultProgress()
    return data
  } catch {
    return defaultProgress()
  }
}

export function saveProgress(progress: UserProgress): void {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress))
}

export function getRemainingPuzzles(progress: UserProgress): number {
  return Math.max(0, FREE_PUZZLES_PER_DAY + progress.adUnlocks - progress.puzzlesPlayed)
}

export function canPlayPuzzle(progress: UserProgress): boolean {
  return getRemainingPuzzles(progress) > 0
}

export function recordPuzzlePlayed(progress: UserProgress): UserProgress {
  const updated = { ...progress, puzzlesPlayed: progress.puzzlesPlayed + 1 }
  saveProgress(updated)
  return updated
}

export function recordAdUnlock(progress: UserProgress): UserProgress {
  const updated = { ...progress, adUnlocks: progress.adUnlocks + 1 }
  saveProgress(updated)
  console.log('[ZipPath] Ad watched — unlocked 1 extra puzzle')
  return updated
}

export function getRemainingHints(progress: UserProgress): number {
  return Math.max(0, FREE_HINTS_PER_DAY - progress.hintsUsed)
}

export function recordHintUsed(progress: UserProgress): UserProgress {
  const updated = { ...progress, hintsUsed: progress.hintsUsed + 1 }
  saveProgress(updated)
  return updated
}

export function markDailyCompleted(progress: UserProgress): UserProgress {
  const updated = { ...progress, dailyCompleted: true }
  saveProgress(updated)
  return updated
}

export { FREE_PUZZLES_PER_DAY, FREE_HINTS_PER_DAY }
