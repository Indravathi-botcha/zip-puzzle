import { useCallback, useEffect, useRef, useState } from 'react'
import Celebration from './components/Celebration'
import GameBoard from './components/GameBoard'
import Header from './components/Header'
import { getDifficultyConfig } from './lib/difficulties'
import { generatePuzzle } from './lib/puzzleGenerator'
import {
  getDifficultyForLevel,
  getHardnessLabel,
  loadLevel,
  saveLevel,
} from './lib/levelFlow'
import { useGame } from './hooks/useGame'
import type { Puzzle } from './types'

function createPuzzleForLevel(level: number): Puzzle | null {
  const difficulty = getDifficultyForLevel(level)
  const cfg = getDifficultyConfig(difficulty)
  for (let i = 0; i < 50; i++) {
    const p = generatePuzzle(cfg.size, cfg.dotCount, level * 10000 + i * 997)
    if (p) return p
  }
  return null
}

export default function App() {
  const [level, setLevel] = useState(loadLevel)
  const [puzzle, setPuzzle] = useState<Puzzle | null>(null)
  const [generating, setGenerating] = useState(true)
  const [showCelebration, setShowCelebration] = useState(false)
  const [puzzleKey, setPuzzleKey] = useState(0)
  const advancedRef = useRef(false)

  const difficulty = getDifficultyForLevel(level)
  const hardness = getHardnessLabel(difficulty)

  const { path, nextDot, started, won, reset, handleCell } = useGame(puzzle)

  const loadPuzzle = useCallback((lvl: number) => {
    setGenerating(true)
    reset()
    const p = createPuzzleForLevel(lvl)
    setPuzzle(p)
    setGenerating(false)
  }, [reset])

  useEffect(() => {
    loadPuzzle(level)
  }, [level, puzzleKey, loadPuzzle])

  useEffect(() => {
    if (!won) {
      advancedRef.current = false
      return
    }
    if (advancedRef.current) return
    advancedRef.current = true
    setShowCelebration(true)
    const next = level + 1
    saveLevel(next)
    const timer = setTimeout(() => {
      setShowCelebration(false)
      setLevel(next)
      setPuzzleKey((k) => k + 1)
    }, 1800)
    return () => clearTimeout(timer)
  }, [won, level])

  const progressText = `${path.length} / ${puzzle ? puzzle.size * puzzle.size : 0}`

  return (
    <div className="min-h-dvh flex flex-col pb-10 max-w-lg mx-auto">
      <Header level={level} hardness={hardness} />

      <main className="flex-1 flex flex-col items-center justify-center gap-3 py-2 px-4">
        {generating && (
          <p className="text-gray-400 text-sm animate-pulse">Loading…</p>
        )}

        {!generating && puzzle && (
          <>
            <p className="text-xs text-gray-500">
              {!started
                ? 'Tap 1 to start · fill every cell'
                : `Next ${nextDot} · ${progressText} cells`}
            </p>
            <GameBoard puzzle={puzzle} path={path} onCell={handleCell} />
          </>
        )}

        {!generating && !puzzle && (
          <p className="text-gray-500 text-sm">Could not generate puzzle. Retrying…</p>
        )}
      </main>

      <Celebration show={showCelebration} />
    </div>
  )
}
