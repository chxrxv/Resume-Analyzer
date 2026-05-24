import { useState } from 'react'
import Header from './components/Header'
import UploadPage from './pages/UploadPage'
import ResultsPage from './pages/ResultsPage'
import LoadingScreen from './components/LoadingScreen'
import axios from 'axios'

export default function App() {
  const [state, setState] = useState('upload') // 'upload' | 'loading' | 'results'
  const [analysisData, setAnalysisData] = useState(null)
  const [error, setError] = useState(null)

  const handleAnalyze = async ({ file, jobDescription }) => {
    setState('loading')
    setError(null)

    const formData = new FormData()
    formData.append('resume', file)
    if (jobDescription) formData.append('job_description', jobDescription)

    try {
      const res = await axios.post('/api/analyze', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        timeout: 60000,
      })
      setAnalysisData(res.data.data)
      setState('results')
    } catch (err) {
      const msg = err.response?.data?.error || 'Something went wrong. Please try again.'
      setError(msg)
      setState('upload')
    }
  }

  const handleReset = () => {
    setAnalysisData(null)
    setError(null)
    setState('upload')
  }

  return (
    <div className="min-h-screen noise">
      {/* Background grid */}
      <div className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(74,222,128,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(74,222,128,0.03) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />
      {/* Glow orb */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] 
        bg-brand-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10">
        <Header onReset={state === 'results' ? handleReset : null} />
        <main className="max-w-6xl mx-auto px-4 py-8">
          {state === 'upload' && (
            <UploadPage onAnalyze={handleAnalyze} error={error} />
          )}
          {state === 'loading' && <LoadingScreen />}
          {state === 'results' && analysisData && (
            <ResultsPage data={analysisData} onReset={handleReset} />
          )}
        </main>
      </div>
    </div>
  )
}
