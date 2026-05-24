import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts'

const MAXES = {
  contact_info: 10,
  work_experience: 25,
  education: 15,
  skills: 20,
  formatting: 15,
  keywords: 15,
}

const LABELS = {
  contact_info: 'Contact Info',
  work_experience: 'Experience',
  education: 'Education',
  skills: 'Skills',
  formatting: 'Formatting',
  keywords: 'Keywords',
}

export default function ScoreBreakdown({ breakdown }) {
  const data = Object.entries(breakdown).map(([key, val]) => ({
    subject: LABELS[key] || key,
    score: Math.round((val / MAXES[key]) * 100),
    raw: val,
    max: MAXES[key],
    fullMark: 100,
  }))

  return (
    <div className="card space-y-5">
      <h3 className="font-display font-bold">Score Breakdown</h3>

      <ResponsiveContainer width="100%" height={240}>
        <RadarChart data={data}>
          <PolarGrid stroke="rgba(255,255,255,0.06)" />
          <PolarAngleAxis
            dataKey="subject"
            tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 11, fontFamily: 'DM Sans' }}
          />
          <Radar
            dataKey="score"
            stroke="#4ade80"
            fill="#4ade80"
            fillOpacity={0.15}
            strokeWidth={2}
          />
          <Tooltip
            contentStyle={{
              background: '#111a14',
              border: '1px solid rgba(74,222,128,0.2)',
              borderRadius: 10,
              color: '#e8f5e8',
              fontSize: 12,
              fontFamily: 'DM Sans',
            }}
            formatter={(val, _, props) => [
              `${props.payload.raw}/${props.payload.max} pts (${val}%)`,
              props.payload.subject
            ]}
          />
        </RadarChart>
      </ResponsiveContainer>

      {/* Bar list */}
      <div className="space-y-3">
        {data.map(({ subject, score, raw, max }) => (
          <div key={subject} className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-white/60">{subject}</span>
              <span className="font-mono text-white/40">{raw}/{max}</span>
            </div>
            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${score}%`,
                  background: score >= 75
                    ? 'linear-gradient(90deg, #16a34a, #4ade80)'
                    : score >= 50
                    ? 'linear-gradient(90deg, #ca8a04, #facc15)'
                    : 'linear-gradient(90deg, #dc2626, #fb923c)',
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
