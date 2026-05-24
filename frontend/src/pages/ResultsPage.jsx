import { Download, RefreshCw, Share2 } from 'lucide-react'
import ATSScoreRing from '../components/ATSScoreRing'
import ScoreBreakdown from '../components/ScoreBreakdown'
import SkillsPanel from '../components/SkillsPanel'
import ImprovementsPanel from '../components/ImprovementsPanel'
import JobMatchPanel from '../components/JobMatchPanel'
import ResumeSummary from '../components/ResumeSummary'

export default function ResultsPage({ data, onReset }) {
  const handleExport = () => {
    const report = {
      filename: data.filename,
      ats_score: data.ats_score,
      summary: data.summary,
      strengths: data.strengths,
      missing_skills: data.missing_skills,
      improvements: data.improvements,
      detected_skills: data.detected_skills,
    }
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'resume-analysis.json'
    a.click()
  }

  return (
    <div className="space-y-6 pb-16">
      {/* Header row */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold">Analysis Complete</h2>
          <p className="text-white/40 text-sm mt-1">Here's your personalized resume report</p>
        </div>
        <div className="flex gap-2">
          <button onClick={handleExport} className="btn-ghost flex items-center gap-2 text-sm py-2 px-4">
            <Download size={14} />
            Export
          </button>
          <button onClick={onReset} className="btn-ghost flex items-center gap-2 text-sm py-2 px-4">
            <RefreshCw size={14} />
            Reanalyze
          </button>
        </div>
      </div>

      {/* Top row: Score + Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ATSScoreRing score={data.ats_score} />
        <ScoreBreakdown breakdown={data.score_breakdown} />
      </div>

      {/* Summary */}
      <ResumeSummary data={data} />

      {/* Job Match (conditional) */}
      {data.job_match_score != null && (
        <JobMatchPanel
          matchScore={data.job_match_score}
          matchDetails={data.job_match_details}
          keywordsFound={data.keywords_found}
          keywordsMissing={data.keywords_missing}
        />
      )}

      {/* Skills */}
      <SkillsPanel
        detected={data.detected_skills || []}
        missing={data.missing_skills || []}
      />

      {/* Improvements */}
      <ImprovementsPanel improvements={data.improvements || []} />

      {/* Footer CTA */}
      <div className="card text-center space-y-3 border-brand-500/20">
        <p className="font-display font-bold text-lg">Ready to improve your resume?</p>
        <p className="text-white/50 text-sm">Apply these suggestions and re-analyze to track your progress.</p>
        <button onClick={onReset} className="btn-primary mx-auto flex items-center gap-2">
          <RefreshCw size={16} />
          Analyze Another Resume
        </button>
      </div>
    </div>
  )
}
