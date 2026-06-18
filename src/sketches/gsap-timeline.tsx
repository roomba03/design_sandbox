// GSAP demo sketch with a timeline-driven bar animation and scrub controls.
// -- this sketch runs a sequence of animated bars that you can replay or scrub through.
import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const BARS = 12

export default function GsapTimeline() {
  const containerRef = useRef<HTMLDivElement>(null)
  const tlRef = useRef<gsap.core.Timeline | null>(null)
  const [progress, setProgress] = useState(0)

  useLayoutEffect(() => {
    const bars = gsap.utils.toArray<HTMLDivElement>('.bar', containerRef.current)
    const tl = gsap.timeline({ paused: true })
      .set(bars, { scaleY: 0, transformOrigin: 'bottom' })
      .to(bars, {
        scaleY: 1,
        duration: 0.6,
        ease: 'elastic.out(1, 0.5)',
        stagger: { each: 0.06, from: 'center' },
      })
      .to(bars, {
        rotate: 360,
        duration: 1,
        ease: 'power2.inOut',
        stagger: { each: 0.03, from: 'center' },
      }, '+=0.2')
      .to(bars, {
        backgroundColor: '#bc8cff',
        duration: 0.5,
        stagger: 0.02,
      }, '<')

    tlRef.current = tl
    tl.play()

    const onUpdate = () => setProgress(tl.progress())
    tl.eventCallback('onUpdate', onUpdate)

    return () => {
      tl.kill()
    }
  }, [])

  return (
    <div ref={containerRef} className="h-full w-full flex flex-col items-center justify-center gap-8 bg-black">
      <div className="flex gap-3 items-end h-48">
        {Array.from({ length: BARS }).map((_, i) => (
          <div key={i} className="bar h-40 w-6 rounded-full bg-[#58a6ff]" />
        ))}
      </div>
      <div className="flex items-center gap-3 w-72">
        <button
          className="px-3 py-1 rounded bg-white/10 text-sm hover:bg-white/20"
          onClick={() => tlRef.current?.restart()}
        >
          replay
        </button>
        <input
          type="range"
          min={0}
          max={1}
          step={0.001}
          value={progress}
          onChange={(e) => {
            const v = Number(e.target.value)
            tlRef.current?.pause().progress(v)
            setProgress(v)
          }}
          className="flex-1"
        />
      </div>
    </div>
  )
}
