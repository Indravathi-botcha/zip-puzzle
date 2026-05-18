import { useCallback, useRef, useState } from 'react'
import type { Cell, Puzzle } from '../types'
import GridCell from './GridCell'
import { NumberDots, PathLines } from './PathOverlay'

interface GameBoardProps {
  puzzle: Puzzle
  path: Cell[]
  onCell: (row: number, col: number) => boolean
}

export default function GameBoard({ puzzle, path, onCell }: GameBoardProps) {
  const [isDragging, setIsDragging] = useState(false)
  const boardRef = useRef<HTMLDivElement>(null)

  const handleInteract = useCallback(
    (row: number, col: number) => {
      onCell(row, col)
    },
    [onCell],
  )

  const handlePointerUp = useCallback(() => {
    setIsDragging(false)
  }, [])

  return (
    <div
      ref={boardRef}
      className="w-full max-w-[min(92vw,20rem)] mx-auto select-none"
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      <div className="p-2 rounded-2xl bg-white border border-gray-200 shadow-sm">
        <div
          className="relative w-full aspect-square grid"
          style={{ gridTemplateColumns: `repeat(${puzzle.size}, 1fr)` }}
          onPointerDown={(e) => {
            if (e.button !== 0 && e.pointerType !== 'touch') return
            setIsDragging(true)
          }}
        >
          <PathLines puzzle={puzzle} path={path} />
          {Array.from({ length: puzzle.size }, (_, row) =>
            Array.from({ length: puzzle.size }, (_, col) => (
              <GridCell
                key={`${row}-${col}`}
                row={row}
                col={col}
                path={path}
                onInteract={handleInteract}
                isDragging={isDragging}
              />
            )),
          )}
          <NumberDots puzzle={puzzle} path={path} />
        </div>
      </div>
    </div>
  )
}
