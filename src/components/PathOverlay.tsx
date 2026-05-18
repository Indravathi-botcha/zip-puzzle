import type { ReactNode } from 'react'
import type { Cell, Puzzle } from '../types'
import { pathIndex } from '../lib/gameLogic'

interface OverlayProps {
  puzzle: Puzzle
  path: Cell[]
}

function cellCenter(col: number, row: number): { x: number; y: number } {
  return { x: col + 0.5, y: row + 0.5 }
}

function buildPathD(path: Cell[]): string {
  if (path.length === 0) return ''
  const [first, ...rest] = path
  let d = `M ${first.col + 0.5} ${first.row + 0.5}`
  for (const c of rest) {
    d += ` L ${c.col + 0.5} ${c.row + 0.5}`
  }
  return d
}

function SvgFrame({ size, children }: { size: number; children: ReactNode }) {
  return (
    <svg
      className="absolute inset-0 w-full h-full"
      style={{ pointerEvents: 'none' }}
      viewBox={`0 0 ${size} ${size}`}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden
    >
      {children}
    </svg>
  )
}

/** Bold path line — rendered behind grid cells */
export function PathLines({ puzzle, path }: OverlayProps) {
  const { size } = puzzle
  const strokeW = size <= 5 ? 0.44 : size <= 6 ? 0.4 : 0.36
  const pathD = buildPathD(path)

  if (path.length < 2) return null

  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <SvgFrame size={size}>
        <defs>
          <linearGradient
            id="zipPathGradient"
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="0"
            x2={size}
            y2={size}
          >
            <stop offset="0%" stopColor="#FFE4C4" />
            <stop offset="45%" stopColor="#FFB04A" />
            <stop offset="100%" stopColor="#F57C00" />
          </linearGradient>
        </defs>
        <path
          d={pathD}
          fill="none"
          stroke="#FFD4A8"
          strokeWidth={strokeW + 0.1}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0.85}
        />
        <path
          d={pathD}
          fill="none"
          stroke="url(#zipPathGradient)"
          strokeWidth={strokeW}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </SvgFrame>
    </div>
  )
}

/** Numbered dots — rendered on top of grid cells */
export function NumberDots({ puzzle, path }: OverlayProps) {
  const { size } = puzzle
  const dotR = size <= 5 ? 0.34 : size <= 6 ? 0.3 : 0.27
  const fontSize = size <= 5 ? 0.38 : size <= 6 ? 0.34 : 0.3

  const dots: { row: number; col: number; num: number }[] = []
  puzzle.dots.forEach((num, key) => {
    const [row, col] = key.split(',').map(Number)
    dots.push({ row, col, num })
  })
  dots.sort((a, b) => a.num - b.num)

  return (
    <div className="absolute inset-0 z-30 pointer-events-none">
      <SvgFrame size={size}>
        {dots.map(({ row, col, num }) => {
          const { x, y } = cellCenter(col, row)
          const onPath = pathIndex(path, row, col) >= 0
          return (
            <g key={`dot-${num}`}>
              <circle
                cx={x}
                cy={y}
                r={dotR}
                fill={onPath ? '#E65100' : '#F57C00'}
                stroke="#fff"
                strokeWidth={0.06}
              />
              <text
                x={x}
                y={y}
                fill="#fff"
                fontSize={fontSize}
                fontWeight="700"
                textAnchor="middle"
                dominantBaseline="central"
                style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
              >
                {num}
              </text>
            </g>
          )
        })}
      </SvgFrame>
    </div>
  )
}
