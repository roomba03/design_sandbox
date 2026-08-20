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
      className="h-full w-full bg-gradient-to-br from-slate-900 to-black"
    />
  )
}
