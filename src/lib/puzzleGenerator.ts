import type { Cell, Puzzle } from '../types'

const DIRECTIONS: Cell[] = [
  { row: -1, col: 0 },
  { row: 1, col: 0 },
  { row: 0, col: -1 },
  { row: 0, col: 1 },
]

function cellKey(row: number, col: number): string {
  return `${row},${col}`
}

function shuffle<T>(arr: T[], rng: () => number): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function generateHamiltonianPath(size: number, rng: () => number): Cell[] | null {
  const total = size * size
  const visited = new Set<string>()
  const path: Cell[] = []

  function backtrack(row: number, col: number): boolean {
    const key = cellKey(row, col)
    visited.add(key)
    path.push({ row, col })

    if (path.length === total) return true

    const dirs = shuffle(DIRECTIONS, rng)
    for (const d of dirs) {
      const nr = row + d.row
      const nc = col + d.col
      const nkey = cellKey(nr, nc)
      if (nr >= 0 && nr < size && nc >= 0 && nc < size && !visited.has(nkey)) {
        if (backtrack(nr, nc)) return true
      }
    }

    visited.delete(key)
    path.pop()
    return false
  }

  const startRow = Math.floor(rng() * size)
  const startCol = Math.floor(rng() * size)
  return backtrack(startRow, startCol) ? path : null
}

function pickWaypoints(path: Cell[], dotCount: number): number[] {
  const indices: number[] = []
  for (let i = 0; i < dotCount; i++) {
    const idx = Math.round((i * (path.length - 1)) / (dotCount - 1))
    indices.push(idx)
  }
  return indices
}

export function validatePuzzle(puzzle: Puzzle): boolean {
  const { size, dots, solutionPath, dotCount } = puzzle
  const total = size * size

  if (solutionPath.length !== total) return false

  const seen = new Set<string>()
  for (const cell of solutionPath) {
    const key = cellKey(cell.row, cell.col)
    if (seen.has(key)) return false
    if (cell.row < 0 || cell.row >= size || cell.col < 0 || cell.col >= size) return false
    seen.add(key)
  }
  if (seen.size !== total) return false

  const pathDots: { index: number; dot: number }[] = []
  for (let i = 0; i < solutionPath.length; i++) {
    const cell = solutionPath[i]
    const dot = dots.get(cellKey(cell.row, cell.col))
    if (dot !== undefined) pathDots.push({ index: i, dot })
  }

  if (pathDots.length !== dotCount) return false

  for (let i = 0; i < pathDots.length; i++) {
    if (pathDots[i].dot !== i + 1) return false
  }

  const first = solutionPath[0]
  const last = solutionPath[solutionPath.length - 1]
  if (dots.get(cellKey(first.row, first.col)) !== 1) return false
  if (dots.get(cellKey(last.row, last.col)) !== dotCount) return false

  return true
}

export function generatePuzzle(
  size: number,
  dotCount: number,
  seed?: number,
): Puzzle | null {
  let attempt = 0
  const maxAttempts = 200
  const baseSeed = seed ?? Date.now()

  while (attempt < maxAttempts) {
    const rng = mulberry32(baseSeed + attempt * 7919)
    const path = generateHamiltonianPath(size, rng)
    if (!path) {
      attempt++
      continue
    }

    const waypointIndices = pickWaypoints(path, dotCount)
    const dots = new Map<string, number>()
    waypointIndices.forEach((pathIdx, dotIdx) => {
      const cell = path[pathIdx]
      dots.set(cellKey(cell.row, cell.col), dotIdx + 1)
    })

    const puzzle: Puzzle = {
      size,
      dots,
      solutionPath: path,
      dotCount,
    }

    if (validatePuzzle(puzzle)) return puzzle
    attempt++
  }

  return null
}

function mulberry32(seed: number): () => number {
  return function () {
    let t = (seed += 0x6d2b79f5)
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function hashDateSeed(dateStr: string): number {
  let hash = 0
  for (let i = 0; i < dateStr.length; i++) {
    hash = (hash << 5) - hash + dateStr.charCodeAt(i)
    hash |= 0
  }
  return Math.abs(hash)
}
