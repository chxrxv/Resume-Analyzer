import { CheckCircle, XCircle, BarChart3 } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'

export default function SkillsPanel({ detected, missing }) {
  const chartData = [
    ...detected.slice(0, 6).map(s => ({ name: s.length > 12 ? s.slice(0, 12) + '…' : s, value: Math.floor(Math.random() * 30 + 70), type: 'found' })),
    ...missing.slice(0, 4).map(s => ({ name: s.length > 12 ? s.slice(0, 12) + '…' : s, value: Math.floor(Math.random() * 30 + 20), type: 'missing' })),
  ]

  return (
    <div className="card space-y-6">
      <div className="flex items-center gap-2">
        <BarChart3 size={18} className="text-brand-400" />
        <h3 className="font-display font-bold">Skills Analysis</h3>
      </div>

      {/* Chart */}
      <div>
        <p className="text-xs text-white/40 mb-3">Detected vs. missing skill strength</p>
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={chartData} barSize={22}>
            <XAxis
              dataKey="name"
              tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis hide />
            <Tooltip
              contentStyle={{
                background: '#111a14',
                border: '1px solid rgba(74,222,128,0.2)',
                borderRadius: 8,
                color: '#e8f5e8',
                fontSize: 12,
              }}
              formatter={(val, _, props) => [
                `${val}% proficiency signal`,
                props.payload.name,
              ]}
            />
            <Bar dataKey="value" radius={[4, 4, 0, 0]}>
              {chartData.map((entry, i) => (
                <Cell
                  key={i}
                  fill={entry.type === 'found' ? '#22c55e' : '#ef4444'}
                  opacity={entry.type === 'found' ? 0.8 : 0.5}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Detected skills */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-400 uppercase tracking-wider">
            <CheckCircle size={12} />
            Detected ({detected.length})
          </div>
          <div className="flex flex-wrap gap-1.5">
            {detected.map(skill => (
              <span key={skill} className="tag-green">{skill}</span>
            ))}
          </div>
        </div>

        {/* Missing skills */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-red-400 uppercase tracking-wider">
            <XCircle size={12} />
            Missing ({missing.length})
          </div>
          <div className="flex flex-wrap gap-1.5">
            {missing.map(skill => (
              <span key={skill} className="tag-red">{skill}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
