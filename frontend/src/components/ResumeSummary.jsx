import { User, Briefcase, GraduationCap, Star, FileText } from 'lucide-react'

export default function ResumeSummary({ data }) {
  const stats = [
    { icon: Briefcase, label: 'Experience', value: `${data.experience_years} yrs` },
    { icon: GraduationCap, label: 'Education', value: data.education_level || 'N/A' },
    { icon: User, label: 'Latest Role', value: data.job_titles?.[0] || 'N/A' },
    { icon: Star, label: 'Top Skills', value: `${data.detected_skills?.length || 0} found` },
  ]

  return (
    <div className="card space-y-5">
      <div className="flex items-center gap-2">
        <FileText size={18} className="text-brand-400" />
        <h3 className="font-display font-bold">Resume Overview</h3>
        <span className="ml-auto text-xs text-white/30 font-mono">{data.filename}</span>
      </div>

      <p className="text-white/60 text-sm leading-relaxed">{data.summary}</p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {stats.map(({ icon: Icon, label, value }) => (
          <div key={label} className="bg-white/3 rounded-xl p-3 space-y-1.5 border border-white/5">
            <Icon size={14} className="text-brand-400" />
            <div className="text-xs text-white/40">{label}</div>
            <div className="font-display font-semibold text-sm truncate" title={value}>{value}</div>
          </div>
        ))}
      </div>

      {/* Strengths */}
      <div className="space-y-2">
        <div className="text-xs font-semibold text-brand-400 uppercase tracking-wider">Strengths</div>
        <div className="space-y-1.5">
          {data.strengths?.map((s, i) => (
            <div key={i} className="flex items-start gap-2 text-sm text-white/60">
              <span className="text-brand-400 mt-0.5 flex-shrink-0">✓</span>
              <span>{s}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
