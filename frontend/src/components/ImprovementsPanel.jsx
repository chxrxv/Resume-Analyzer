import { AlertTriangle, Info, ChevronDown, ChevronUp } from 'lucide-react'
import { useState } from 'react'

const PRIORITY_CONFIG = {
  high: {
    label: 'High Priority',
    class: 'bg-red-500/10 border-red-500/30',
    dot: 'bg-red-400',
    text: 'text-red-400',
    icon: <AlertTriangle size={14} className="text-red-400" />,
  },
  medium: {
    label: 'Medium',
    class: 'bg-yellow-500/10 border-yellow-500/30',
    dot: 'bg-yellow-400',
    text: 'text-yellow-400',
    icon: <Info size={14} className="text-yellow-400" />,
  },
  low: {
    label: 'Low Priority',
    class: 'bg-blue-500/10 border-blue-500/30',
    dot: 'bg-blue-400',
    text: 'text-blue-400',
    icon: <Info size={14} className="text-blue-400" />,
  },
}

function ImprovementCard({ item, index }) {
  const [expanded, setExpanded] = useState(index < 2)
  const cfg = PRIORITY_CONFIG[item.priority] || PRIORITY_CONFIG.medium

  return (
    <div className={`rounded-xl border p-4 space-y-2 ${cfg.class} transition-all`}>
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center justify-between w-full text-left"
      >
        <div className="flex items-center gap-2">
          {cfg.icon}
          <span className="font-display font-semibold text-sm">{item.area}</span>
          <span className={`text-xs font-mono ${cfg.text} opacity-60`}>{cfg.label}</span>
        </div>
        {expanded
          ? <ChevronUp size={14} className="text-white/30" />
          : <ChevronDown size={14} className="text-white/30" />
        }
      </button>
      {expanded && (
        <p className="text-sm text-white/60 leading-relaxed pl-5">{item.suggestion}</p>
      )}
    </div>
  )
}

export default function ImprovementsPanel({ improvements }) {
  const sorted = [...improvements].sort((a, b) => {
    const order = { high: 0, medium: 1, low: 2 }
    return (order[a.priority] ?? 1) - (order[b.priority] ?? 1)
  })

  return (
    <div className="card space-y-4">
      <h3 className="font-display font-bold">Improvement Suggestions</h3>
      <div className="space-y-3">
        {sorted.map((item, i) => (
          <ImprovementCard key={i} item={item} index={i} />
        ))}
      </div>
    </div>
  )
}
