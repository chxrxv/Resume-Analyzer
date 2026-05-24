import { Target, CheckCircle, XCircle } from 'lucide-react'

function MatchRing({ score }) {
  const color = score >= 75 ? '#4ade80' : score >= 50 ? '#facc15' : '#fb923c'
  const r = 40
  const circ = 2 * Math.PI * r
  const offset = circ - (score / 100) * circ

  return (
    <div className="relative" style={{ width: 100, height: 100 }}>
      <svg width="100" height="100" className="-rotate-90" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
        <circle
          cx="50" cy="50" r={r} fill="none"
          stroke={color} strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          style={{ transition: 'all 1s ease' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display font-bold text-xl" style={{ color }}>{score}</span>
        <span className="text-white/30 text-xs">%</span>
      </div>
    </div>
  )
}

export default function JobMatchPanel({ matchScore, matchDetails, keywordsFound, keywordsMissing }) {
  if (matchScore == null) return null

  return (
    <div className="card space-y-5">
      <div className="flex items-center gap-2">
        <Target size={18} className="text-brand-400" />
        <h3 className="font-display font-bold">Job Description Match</h3>
      </div>

      <div className="flex items-center gap-6">
        <MatchRing score={matchScore} />
        <div className="flex-1">
          <div className="text-2xl font-display font-bold">
            {matchScore >= 75 ? 'Strong Match' : matchScore >= 50 ? 'Partial Match' : 'Weak Match'}
          </div>
          <p className="text-sm text-white/50 mt-1 leading-relaxed">{matchDetails}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-400 uppercase tracking-wider">
            <CheckCircle size={12} />
            Keywords Found
          </div>
          <div className="flex flex-wrap gap-1.5">
            {keywordsFound?.map(k => <span key={k} className="tag-green">{k}</span>)}
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-red-400 uppercase tracking-wider">
            <XCircle size={12} />
            Keywords Missing
          </div>
          <div className="flex flex-wrap gap-1.5">
            {keywordsMissing?.map(k => <span key={k} className="tag-red">{k}</span>)}
          </div>
        </div>
      </div>
    </div>
  )
}
