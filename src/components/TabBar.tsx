import type { Tab } from '../types'

interface TabBarProps {
  active: Tab
  onChange: (tab: Tab) => void
  dailyCompleted: boolean
}

export default function TabBar({ active, onChange, dailyCompleted }: TabBarProps) {
  return (
    <nav className="flex gap-1 p-1 mx-4 rounded-xl bg-surface border border-surface-border shadow-sm">
      <button
        type="button"
        onClick={() => onChange('play')}
        className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors ${
          active === 'play'
            ? 'bg-zip-500 text-white shadow-sm'
            : 'text-gray-500 hover:text-gray-700'
        }`}
      >
        Play
      </button>
      <button
        type="button"
        onClick={() => onChange('daily')}
        className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors relative ${
          active === 'daily'
            ? 'bg-zip-500 text-white shadow-sm'
            : 'text-gray-500 hover:text-gray-700'
        }`}
      >
        Daily
        {dailyCompleted && (
          <span className="absolute top-1.5 right-3 w-2 h-2 rounded-full bg-green-500" />
        )}
      </button>
    </nav>
  )
}
