import { useEffect, useState } from 'react'
import { Brain } from 'lucide-react'

const STEPS = [
  { label: 'Parsing PDF', sub: 'Extracting text content...', duration: 1500 },
  { label: 'Reading Resume', sub: 'Identifying sections & structure...', duration: 2000 },
  { label: 'AI Analysis', sub: 'Consulting GPT-4o for insights...', duration: 4000 },
  { label: 'Scoring ATS', sub: 'Calculating compatibility score...', duration: 2000 },
  { label: 'Generating Report', sub: 'Crafting personalized suggestions...', duration: 1500 },
]

export default function LoadingScreen() {
  const [currentStep, setCurrentStep] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let step = 0
    let totalElapsed = 0
    const totalDuration = STEPS.reduce((s, x) => s + x.duration, 0)

    const advance = () => {
      if (step >= STEPS.length) return
      totalElapsed += STEPS[step].duration
      setProgress(Math.round((totalElapsed / totalDuration) * 95))
      step++
      setCurrentStep(step)
      if (step < STEPS.length) setTimeout(advance, STEPS[step]?.duration || 1000)
    }

    setTimeout(advance, STEPS[0].duration)
    return () => {}
  }, [])

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] gap-10">
      {/* Animated brain icon */}
      <div className="relative">
        <div className="w-24 h-24 rounded-full border-2 border-brand-500/20 
          flex items-center justify-center animate-pulse-slow">
          <div className="w-16 h-16 rounded-full border-2 border-brand-500/40 
            flex items-center justify-center">
            <Brain size={28} className="text-brand-400" />
          </div>
        </div>
        {/* Orbit dot */}
        <div className="absolute inset-0 animate-spin-slow">
          <div className="w-3 h-3 bg-brand-400 rounded-full absolute -top-1 left-1/2 -translate-x-1/2
            shadow-[0_0_8px_rgba(74,222,128,0.8)]" />
        </div>
      </div>

      <div className="text-center space-y-2">
        <h2 className="font-display text-2xl font-bold">
          {currentStep < STEPS.length ? STEPS[currentStep]?.label : 'Finalizing...'}
        </h2>
        <p className="text-white/50 text-sm font-body">
          {currentStep < STEPS.length ? STEPS[currentStep]?.sub : 'Almost done!'}
        </p>
      </div>

      {/* Progress bar */}
      <div className="w-64 space-y-2">
        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-brand-600 to-brand-400 rounded-full 
              transition-all duration-700 ease-out shadow-[0_0_8px_rgba(74,222,128,0.5)]"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-white/30 font-mono">
          <span>Analyzing resume</span>
          <span>{progress}%</span>
        </div>
      </div>

      {/* Steps */}
      <div className="flex flex-col gap-2 w-64">
        {STEPS.map((step, i) => (
          <div key={i} className={`flex items-center gap-3 text-sm transition-all duration-300 ${
            i < currentStep ? 'text-brand-400' : i === currentStep ? 'text-white' : 'text-white/20'
          }`}>
            <div className={`w-5 h-5 rounded-full border flex items-center justify-center flex-shrink-0 transition-all ${
              i < currentStep
                ? 'border-brand-400 bg-brand-500/20'
                : i === currentStep
                ? 'border-white/50 shimmer'
                : 'border-white/10'
            }`}>
              {i < currentStep && <div className="w-2 h-2 rounded-full bg-brand-400" />}
              {i === currentStep && <div className="w-2 h-2 rounded-full bg-white/60 animate-pulse" />}
            </div>
            {step.label}
          </div>
        ))}
      </div>
    </div>
  )
}
