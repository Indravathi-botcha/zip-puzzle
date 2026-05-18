import { DIFFICULTIES } from '../lib/difficulties'
import type { Difficulty } from '../types'

interface DifficultySelectorProps {
  value: Difficulty
  onChange: (d: Difficulty) => void
  disabled?: boolean
}

export default function DifficultySelector({
  value,
  onChange,
  disabled,
}: DifficultySelectorProps) {
  return (
    <div className="flex gap-2 px-4 justify-center">
      {DIFFICULTIES.map((d) => (
        <button
          key={d.id}
          type="button"
          disabled={disabled}
          onClick={() => onChange(d.id)}
          className={`
            px-3 py-2 rounded-xl text-xs font-medium transition-all
            disabled:opacity-50
            ${
              value === d.id
                ? 'bg-zip-500 text-white shadow-md shadow-zip-500/30'
                : 'bg-surface text-gray-500 border border-surface-border'
            }
          `}
        >
          {d.label}
          <span className="block text-[10px] opacity-80 mt-0.5">
            {d.size}×{d.size}
          </span>
        </button>
      ))}
    </div>
  )
}
