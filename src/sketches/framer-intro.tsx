// Framer Motion demo sketch with draggable cards and animated entry/exit motion.
// -- this sketch shows draggable colored cards that animate in and out.
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { useControls } from 'leva'

const COLORS = ['#ff5d73', '#ffb454', '#7ee787', '#58a6ff', '#bc8cff']

export default function FramerIntro() {
  const [active, setActive] = useState<number | null>(null)
  const { count, stagger } = useControls('framer-intro', {
    count: { value: 5, min: 1, max: 10, step: 1 },
    stagger: { value: 0.08, min: 0, max: 0.3, step: 0.01 },
  })

  return (
    <div className="h-full w-full flex items-center justify-center bg-black gap-4 flex-wrap p-8">
      <AnimatePresence>
        {Array.from({ length: count }).map((_, i) => (
          <motion.div
            key={i}
            layout
            drag
            dragSnapToOrigin
            initial={{ opacity: 0, y: 40, scale: 0.6 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ delay: i * stagger, type: 'spring', stiffness: 260, damping: 20 }}
            whileHover={{ scale: 1.15, rotate: -4 }}
            whileTap={{ scale: 0.9, rotate: 4 }}
            onClick={() => setActive(active === i ? null : i)}
            className="h-24 w-24 rounded-2xl cursor-grab active:cursor-grabbing shadow-2xl"
            style={{ background: COLORS[i % COLORS.length] }}
          >
            <motion.div
              layout
              animate={{ height: active === i ? 60 : 0 }}
              className="overflow-hidden text-xs text-black/70 font-mono px-2"
            >
              drag me
            </motion.div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
