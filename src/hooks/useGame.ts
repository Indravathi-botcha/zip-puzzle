import { useCallback, useEffect, useRef, useState } from 'react'
import type { Cell, Puzzle } from '../types'
import { processCellTap } from '../lib/gameLogic'

interface GameSnapshot {
  path: Cell[]
  nextDot: number
  started: boolean
  won: boolean
}

export function useGame(puzzle: Puzzle | null) {
  const [path, setPath] = useState<Cell[]>([])
  const [nextDot, setNextDot] = useState(1)
  const [started, setStarted] = useState(false)
  const [won, setWon] = useState(false)

  const snapshotRef = useRef<GameSnapshot>({ path: [], nextDot: 1, started: false, won: false })

  useEffect(() => {
    snapshotRef.current = { path, nextDot, started, won }
  }, [path, nextDot, started, won])

  const reset = useCallback(() => {
    const empty = { path: [], nextDot: 1, started: false, won: false }
    snapshotRef.current = empty
    setPath([])
    setNextDot(1)
    setStarted(false)
    setWon(false)
  }, [])

  const handleCell = useCallback(
    (row: number, col: number) => {
      if (!puzzle) return false

      const snap = snapshotRef.current
      if (snap.won) return false

      const result = processCellTap(puzzle, snap.path, snap.nextDot, snap.started, row, col)
      if (!result) return false

      snapshotRef.current = {
        path: result.path,
        nextDot: result.nextDot,
        started: result.started,
        won: result.won,
      }
      setPath(result.path)
      setNextDot(result.nextDot)
      setStarted(result.started)
      setWon(result.won)
      return true
    },
    [puzzle],
  )

  return {
    path,
    nextDot,
    started,
    won,
    reset,
    handleCell,
  }
}
