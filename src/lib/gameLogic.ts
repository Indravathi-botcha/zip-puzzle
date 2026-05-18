import type { Cell, Puzzle } from '../types'

export function cellKey(row: number, col: number): string {
  return `${row},${col}`
}

export function areAdjacent(a: Cell, b: Cell): boolean {
  const dr = Math.abs(a.row - b.row)
  const dc = Math.abs(a.col - b.col)
  return (dr === 1 && dc === 0) || (dr === 0 && dc === 1)
}

export function pathIndex(path: Cell[], row: number, col: number): number {
  return path.findIndex((c) => c.row === row && c.col === col)
}

export function getDotAt(puzzle: Puzzle, row: number, col: number): number | undefined {
  return puzzle.dots.get(cellKey(row, col))
}

export function canExtendTo(
  puzzle: Puzzle,
  path: Cell[],
  nextDot: number,
  row: number,
  col: number,
): boolean {
  const size = puzzle.size
  if (row < 0 || row >= size || col < 0 || col >= size) return false

  const key = cellKey(row, col)
  const existingIdx = pathIndex(path, row, col)
  if (existingIdx >= 0) return false

  if (path.length === 0) return false

  const last = path[path.length - 1]
  if (!areAdjacent(last, { row, col })) return false

  const dot = puzzle.dots.get(key)
  const total = puzzle.size * puzzle.size
  if (dot !== undefined) {
    if (dot !== nextDot) return false
    if (dot === puzzle.dotCount && path.length + 1 !== total) return false
  }

  return true
}

export function checkWin(puzzle: Puzzle, path: Cell[], nextDot: number): boolean {
  const total = puzzle.size * puzzle.size
  if (path.length !== total) return false
  if (nextDot !== puzzle.dotCount + 1) return false

  const last = path[path.length - 1]
  const lastDot = getDotAt(puzzle, last.row, last.col)
  return lastDot === puzzle.dotCount
}

export function processCellTap(
  puzzle: Puzzle,
  path: Cell[],
  nextDot: number,
  started: boolean,
  row: number,
  col: number,
): {
  path: Cell[]
  nextDot: number
  started: boolean
  won: boolean
} | null {
  const key = cellKey(row, col)
  const dot = puzzle.dots.get(key)
  const existingIdx = pathIndex(path, row, col)

  if (existingIdx >= 0) {
    // Already at path tip — nothing to do
    if (existingIdx === path.length - 1) return null
    const newPath = path.slice(0, existingIdx + 1)
    let newNextDot = 1
    for (const cell of newPath) {
      const d = puzzle.dots.get(cellKey(cell.row, cell.col))
      if (d !== undefined && d >= newNextDot) newNextDot = d + 1
    }
    return { path: newPath, nextDot: newNextDot, started: true, won: false }
  }

  if (!started) {
    if (dot !== 1) return null
    const newPath = [{ row, col }]
    return {
      path: newPath,
      nextDot: 2,
      started: true,
      won: checkWin(puzzle, newPath, 2),
    }
  }

  if (!canExtendTo(puzzle, path, nextDot, row, col)) return null

  const newPath = [...path, { row, col }]
  const newNextDot = dot !== undefined ? nextDot + 1 : nextDot
  const won = checkWin(puzzle, newPath, newNextDot)

  return { path: newPath, nextDot: newNextDot, started: true, won }
}

export function getNextHintCell(puzzle: Puzzle, path: Cell[], nextDot: number): Cell | null {
  const solution = puzzle.solutionPath
  const currentLen = path.length

  if (currentLen >= solution.length) return null

  if (path.length === 0) {
    const start = solution[0]
    if (puzzle.dots.get(cellKey(start.row, start.col)) === 1) return start
    return null
  }

  const expected = solution[currentLen]
  const last = path[path.length - 1]
  if (last.row === expected.row && last.col === expected.col) {
    return currentLen + 1 < solution.length ? solution[currentLen + 1] : null
  }

  for (let i = currentLen; i < solution.length; i++) {
    const cell = solution[i]
    if (areAdjacent(path[path.length - 1], cell)) {
      const dot = puzzle.dots.get(cellKey(cell.row, cell.col))
      if (dot !== undefined && dot !== nextDot) continue
      return cell
    }
  }

  return solution[currentLen] ?? null
}
