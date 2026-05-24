import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, FileText, X, Sparkles, Target, Zap, Shield } from 'lucide-react'

const FEATURES = [
  { icon: Target, label: 'ATS Score', desc: 'Get your applicant tracking score out of 100' },
  { icon: Zap, label: 'Skill Gap', desc: 'Discover missing skills for your target role' },
  { icon: Sparkles, label: 'AI Suggestions', desc: 'Personalized improvement recommendations' },
  { icon: Shield, label: 'Job Match', desc: 'Match resume against any job description' },
]

export default function UploadPage({ onAnalyze, error }) {
  const [file, setFile] = useState(null)
  const [jobDescription, setJobDescription] = useState('')
  const [showJD, setShowJD] = useState(false)

  const onDrop = useCallback((accepted) => {
    if (accepted[0]) setFile(accepted[0])
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024,
  })

  const handleSubmit = () => {
    if (!file) return
    onAnalyze({ file, jobDescription: jobDescription.trim() || null })
  }

  return (
    <div className="space-y-12">
      {/* Hero */}
      <div className="text-center space-y-4 pt-8">
        <div className="inline-flex items-center gap-2 tag-green mb-4">
          <Sparkles size={12} />
          <span>Powered by GPT-4o</span>
        </div>
        <h1 className="font-display text-5xl sm:text-6xl font-bold leading-tight">
          Make Your Resume
          <br />
          <span className="text-brand-400" style={{
            background: 'linear-gradient(135deg, #4ade80, #22c55e, #86efac)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>Unstoppable</span>
        </h1>
        <p className="text-white/50 text-lg max-w-xl mx-auto font-body font-light">
          AI-powered analysis that tells you exactly what recruiters and ATS systems see — 
          and how to fix it in minutes.
        </p>
      </div>

      {/* Feature pills */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {FEATURES.map(({ icon: Icon, label, desc }) => (
          <div key={label} className="card hover:border-brand-500/30 transition-all duration-300 
            group cursor-default text-center space-y-2">
            <div className="w-10 h-10 rounded-xl bg-brand-500/10 border border-brand-500/20 
              flex items-center justify-center mx-auto group-hover:bg-brand-500/20 transition-colors">
              <Icon size={18} className="text-brand-400" />
            </div>
            <div className="font-display font-semibold text-sm">{label}</div>
            <div className="text-xs text-white/40 leading-relaxed">{desc}</div>
          </div>
        ))}
      </div>

      {/* Upload zone */}
      <div className="max-w-2xl mx-auto space-y-4">
        {error && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 text-red-400 text-sm flex items-start gap-3">
            <X size={16} className="mt-0.5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div
          {...getRootProps()}
          className={`relative rounded-2xl border-2 border-dashed p-12 text-center cursor-pointer
            transition-all duration-300 group
            ${isDragActive
              ? 'border-brand-400 bg-brand-500/10 scale-[1.01]'
              : file
              ? 'border-brand-500/50 bg-brand-500/5'
              : 'border-white/10 hover:border-brand-500/40 hover:bg-brand-500/5'
            }`}
        >
          <input {...getInputProps()} />

          {file ? (
            <div className="space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-brand-500/20 border border-brand-500/30 
                flex items-center justify-center mx-auto">
                <FileText size={24} className="text-brand-400" />
              </div>
              <div>
                <p className="font-display font-semibold text-brand-400">{file.name}</p>
                <p className="text-white/40 text-sm mt-1">
                  {(file.size / 1024).toFixed(1)} KB · PDF
                </p>
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); setFile(null) }}
                className="inline-flex items-center gap-1 text-xs text-red-400/70 hover:text-red-400 
                  transition-colors mt-2"
              >
                <X size={12} /> Remove file
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 
                flex items-center justify-center mx-auto group-hover:border-brand-500/30 
                group-hover:bg-brand-500/10 transition-all duration-300">
                <Upload size={22} className="text-white/30 group-hover:text-brand-400 transition-colors" />
              </div>
              <div>
                <p className="font-display font-semibold text-lg">
                  {isDragActive ? 'Drop it here' : 'Drop your resume PDF'}
                </p>
                <p className="text-white/40 text-sm mt-1">or click to browse · Max 10MB</p>
              </div>
              <div className="inline-flex items-center gap-1 tag bg-white/5 border-white/10 text-white/30">
                <FileText size={10} />
                PDF only
              </div>
            </div>
          )}
        </div>

        {/* Optional job description */}
        <div className="card space-y-3">
          <button
            onClick={() => setShowJD(!showJD)}
            className="flex items-center justify-between w-full text-sm group"
          >
            <div className="flex items-center gap-2">
              <Target size={15} className="text-brand-400" />
              <span className="font-medium">Job Description Match</span>
              <span className="tag-green text-xs">Optional</span>
            </div>
            <span className="text-white/30 group-hover:text-brand-400 transition-colors text-xs">
              {showJD ? 'Hide ↑' : 'Add ↓'}
            </span>
          </button>

          {showJD && (
            <div className="space-y-2 animate-fade-up">
              <p className="text-xs text-white/40">
                Paste a job description to see how well your resume matches and get targeted suggestions.
              </p>
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the job description here..."
                rows={6}
                className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm 
                  text-white/80 placeholder-white/20 resize-none focus:outline-none 
                  focus:border-brand-500/40 transition-colors font-body"
              />
            </div>
          )}
        </div>

        <button
          onClick={handleSubmit}
          disabled={!file}
          className="btn-primary w-full flex items-center justify-center gap-2 text-base py-4"
        >
          <Sparkles size={18} />
          Analyze My Resume
        </button>

        <p className="text-center text-xs text-white/25">
          Your resume is processed securely and never stored on our servers.
        </p>
      </div>
    </div>
  )
}
