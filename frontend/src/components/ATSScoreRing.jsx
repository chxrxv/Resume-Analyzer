import { useEffect, useState } from 'react'

const CIRCUMFERENCE = 2 * Math.PI * 90 // r=90

function getColor(score) {
  if (score >= 80) return '#4ade80'
  if (score >= 60) return '#facc15'
  if (score >= 40) return '#fb923c'
  return '#f87171'
}

function getLabel(score) {
  if (score >= 80) return { text: 'Excellent', sub: 'ATS-ready resume' }
  if (score >= 65) return { text: 'Good', sub: 'Minor improvements needed' }
  if (score >= 45) return { text: 'Fair', sub: 'Significant gaps found' }
  return { text: 'Poor', sub: 'Major revision needed' }
}

export default function ATSScoreRing({ score }) {
  const [animated, setAnimated] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      let start = 0
      const step = score / 50
      const interval = setInterval(() => {
        start += step
        if (start >= score) { setAnimated(score); clearInterval(interval) }
        else setAnimated(Math.round(start))
      }, 20)
      return () => clearInterval(interval)
    }, 200)
    return () => clearTimeout(timer)
  }, [score])

  const color = getColor(score)
  const { text, sub } = getLabel(score)
  const offset = CIRCUMFERENCE - (animated / 100) * CIRCUMFERENCE

  return (
    <div className="card flex flex-col items-center gap-4">
      <h3 className="font-display font-bold text-white/60 text-sm uppercase tracking-widest">
        ATS Score
      </h3>

      <div className="relative" style={{ width: 220, height: 220 }}>
        <svg width="220" height="220" className="score-ring -rotate-90" viewBox="0 0 220 220">
          {/* Track */}
          <circle cx="110" cy="110" r="90" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="12" />
          {/* Progress */}
          <circle
            cx="110" cy="110" r="90" fill="none"
            stroke={color} strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={offset}
            style={{ transition: 'stroke-dashoffset 0.05s linear, stroke 0.5s ease' }}
          />
        </svg>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display font-bold leading-none"
            style={{ fontSize: 56, color }}>
            {animated}
          </span>
          <span className="text-white/40 text-xs font-mono">/100</span>
        </div>
      </div>

      <div className="text-center">
        <div className="font-display font-bold text-xl" style={{ color }}>{text}</div>
        <div className="text-white/40 text-sm">{sub}</div>
      </div>
    </div>
  )
}
