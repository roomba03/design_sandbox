// Interactive cursor sketch with a magnetic button hover effect and animated trail.
// -- this sketch makes buttons feel magnetic when the cursor gets close.
import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useGesture } from '@use-gesture/react'

function MagneticButton({ label }: { label: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 300, damping: 20 })
  const sy = useSpring(y, { stiffness: 300, damping: 20 })

  const bind = useGesture({
    onMove: ({ xy: [px, py] }) => {
      const rect = ref.current?.getBoundingClientRect()
      if (!rect) return
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = px - cx
      const dy = py - cy
      const dist = Math.hypot(dx, dy)
      if (dist < 120) {
        x.set(dx * 0.4)
        y.set(dy * 0.4)
      } else {
        x.set(0)
        y.set(0)
      }
    },
  })

  return (
    <div ref={ref} {...bind()} className="h-28 w-28">
      <motion.div
        style={{ x: sx, y: sy }}
        className="h-28 w-28 rounded-full bg-[#58a6ff] flex items-center justify-center text-black font-medium select-none"
      >
        {label}
      </motion.div>
    </div>
  )
}

export default function InteractiveCursor() {
  const cursorX = useMotionValue(0)
  const cursorY = useMotionValue(0)
  const trailX = useSpring(cursorX, { stiffness: 150, damping: 15 })
  const trailY = useSpring(cursorY, { stiffness: 150, damping: 15 })

  return (
    <div
      className="h-full w-full bg-black flex items-center justify-center gap-16 relative overflow-hidden"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        cursorX.set(e.clientX - rect.left)
        cursorY.set(e.clientY - rect.top)
      }}
    >
      <motion.div
        className="absolute h-10 w-10 rounded-full border border-white/40 pointer-events-none"
        style={{ x: trailX, y: trailY, translateX: '-50%', translateY: '-50%' }}
      />
      <MagneticButton label="hover" />
      <MagneticButton label="me" />
    </div>
  )
}
