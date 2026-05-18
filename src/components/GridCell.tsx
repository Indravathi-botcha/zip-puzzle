import type { Cell } from '../types'
import { pathIndex } from '../lib/gameLogic'

interface GridCellProps {
  row: number
  col: number
  path: Cell[]
  onInteract: (row: number, col: number) => void
  isDragging: boolean
}

export default function GridCell({
  row,
  col,
  path,
  onInteract,
  isDragging,
}: GridCellProps) {
  const pathIdx = pathIndex(path, row, col)
  const inPath = pathIdx >= 0
  const isTip = pathIdx === path.length - 1 && path.length > 0

  return (
    <button
      type="button"
      className={`
        relative z-10 aspect-square transition-colors duration-75
        select-none touch-none
        border border-gray-200/60
        ${inPath ? 'bg-zip-100/30' : 'bg-white/40'}
        ${!inPath ? 'hover:bg-white/70' : ''}
        ${isDragging && inPath ? 'cursor-grabbing' : ''}
      `}
      onPointerDown={(e) => {
        e.preventDefault()
        onInteract(row, col)
      }}
      onPointerEnter={() => {
        if (!isDragging) return
        // When dragging back, only trim path when entering an earlier cell (not the tip)
        if (pathIdx >= 0 && !isTip) onInteract(row, col)
        else if (pathIdx < 0) onInteract(row, col)
      }}
      aria-label={`Cell ${row + 1}, ${col + 1}`}
    />
  )
}
