// Viewer wrapper for an individual sketch, with prev/next controls and keyboard nav.
// -- this page shows one sketch and lets you move to the next or go back.
import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { sketches, getSketch } from '../sketches/registry'

export default function SketchFrame() {
  const { slug = '' } = useParams()
  const navigate = useNavigate()
  const index = sketches.findIndex((s) => s.slug === slug)
  const sketch = getSketch(slug)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
      if (e.key === 'Escape') navigate('/')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index])

  function go(dir: 1 | -1) {
    if (index === -1) return
    const next = (index + dir + sketches.length) % sketches.length
    navigate(`/sketch/${sketches[next].slug}`)
  }

  if (!sketch) {
    return (
      <div className="h-full w-full flex items-center justify-center bg-black text-white/60">
        Sketch "{slug}" not found.
      </div>
    )
  }

  const Component = sketch.component

  return (
    <div className="h-full w-full flex flex-col bg-black">
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 text-sm text-white/70">
        <button onClick={() => navigate('/')} className="hover:text-white transition-colors">
          ← gallery
        </button>
        <span className="font-medium text-white">{sketch.title}</span>
        <div className="flex gap-3">
          <button onClick={() => go(-1)} className="hover:text-white transition-colors">
            ← prev
          </button>
          <button onClick={() => go(1)} className="hover:text-white transition-colors">
            next →
          </button>
        </div>
      </div>
      <div className="flex-1 min-h-0">
        <Component />
      </div>
    </div>
  )
}
