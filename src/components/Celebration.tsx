import { useEffect } from 'react'
import confetti from 'canvas-confetti'

interface CelebrationProps {
  show: boolean
  onDone?: () => void
}

export default function Celebration({ show, onDone }: CelebrationProps) {
  useEffect(() => {
    if (!show) return

    const duration = 2500
    const end = Date.now() + duration

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors: ['#FFD9A8', '#FF9F43', '#F57C00', '#FFFFFF'],
      })
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors: ['#FFD9A8', '#FF9F43', '#F57C00', '#FFFFFF'],
      })
      if (Date.now() < end) requestAnimationFrame(frame)
    }
    frame()

    const t = setTimeout(() => onDone?.(), duration)
    return () => clearTimeout(t)
  }, [show, onDone])

  if (!show) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
      <div className="animate-scale-in bg-surface border border-zip-200 rounded-2xl px-8 py-6 text-center shadow-xl">
        <div className="text-4xl mb-2">🎉</div>
        <h2 className="text-2xl font-bold text-zip-600">Puzzle Complete!</h2>
        <p className="text-gray-500 mt-1 text-sm">Every cell filled. Perfect path.</p>
      </div>
    </div>
  )
}
