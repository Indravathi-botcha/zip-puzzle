export default function PremiumBadge() {
  return (
    <div className="mx-4 mb-3 p-3 rounded-xl bg-surface border border-surface-border opacity-60 shadow-sm">
      <div className="flex items-center gap-2">
        <span className="text-lg">👑</span>
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-600">ZipPath Premium</p>
          <p className="text-xs text-gray-400">Unlimited puzzles · No ads · Unlimited hints</p>
        </div>
        <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-400 font-medium">
          Locked
        </span>
      </div>
    </div>
  )
}
