// Blank template — copy this file to start a new sketch.
// -- edit the default export function to add your animation.
import { useEffect, useRef } from 'react'

export default function BlankTemplate() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Animation setup here
  }, [])

  return (
    <div
      ref={containerRef}
      className="h-full w-full flex items-center justify-center bg-gradient-to-br from-slate-900 to-black"
    >
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white mb-4">Blank Sketch</h1>
        <p className="text-slate-400">Start building your animation here.</p>
      </div>
    </div>
  )
}
