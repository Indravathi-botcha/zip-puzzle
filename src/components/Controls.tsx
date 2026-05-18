interface ControlsProps {
  onUndo: () => void
  onReset: () => void
  onHint: () => void
  hintsLeft: number
  canUndo: boolean
}

export default function Controls({
  onUndo,
  onReset,
  onHint,
  hintsLeft,
  canUndo,
}: ControlsProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 px-4">
      <button
        type="button"
        onClick={onUndo}
        disabled={!canUndo}
        className="flex-1 min-w-[5rem] px-4 py-2.5 rounded-xl bg-surface border border-surface-border
          text-sm font-medium text-gray-700 disabled:opacity-40 disabled:cursor-not-allowed
          active:scale-95 transition-transform shadow-sm"
      >
        Undo
      </button>
      <button
        type="button"
        onClick={onReset}
        className="flex-1 min-w-[5rem] px-4 py-2.5 rounded-xl bg-surface border border-surface-border
          text-sm font-medium text-gray-700 active:scale-95 transition-transform shadow-sm"
      >
        Reset
      </button>
      <button
        type="button"
        onClick={onHint}
        disabled={hintsLeft <= 0}
        className="flex-1 min-w-[5rem] px-4 py-2.5 rounded-xl bg-zip-500 border border-zip-600
          text-sm font-medium text-white
          disabled:opacity-40 disabled:cursor-not-allowed active:scale-95 transition-transform shadow-sm"
      >
        Hint ({hintsLeft})
      </button>
    </div>
  )
}
