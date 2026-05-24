import { Brain, RotateCcw, Github } from 'lucide-react'

export default function Header({ onReset }) {
  return (
    <header className="border-b border-[rgba(74,222,128,0.08)] bg-[rgba(10,15,13,0.8)] 
      backdrop-blur-xl sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-brand-500/20 border border-brand-500/30 
            flex items-center justify-center">
            <Brain size={16} className="text-brand-400" />
          </div>
          <span className="font-display font-bold text-lg tracking-tight">
            Resume<span className="text-brand-400">IQ</span>
          </span>
          <span className="hidden sm:block text-xs text-white/30 font-mono border border-white/10 
            px-2 py-0.5 rounded-full">AI-Powered</span>
        </div>

        <div className="flex items-center gap-3">
          {onReset && (
            <button onClick={onReset} className="btn-ghost flex items-center gap-2 text-sm py-2 px-4">
              <RotateCcw size={14} />
              New Analysis
            </button>
          )}
          <a href="https://github.com" target="_blank" rel="noopener noreferrer"
            className="p-2 text-white/40 hover:text-brand-400 transition-colors">
            <Github size={18} />
          </a>
        </div>
      </div>
    </header>
  )
}
