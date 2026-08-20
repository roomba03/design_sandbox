// Gallery card with a live mini-preview of the sketch's own component.
import { Link } from 'react-router-dom'
import type { sketches } from '../sketches/registry'

// Sketches with a fixed intrinsic pixel size don't shrink to fit the
// thumbnail on their own — scale them down instead of letting them crop.
// `bg` fills the thumbnail behind the scaled-down island so it doesn't letterbox.
const FIXED_SIZE: Record<string, { width: number; height: number; bg: string }> = {
  'two-dish': { width: 420, height: 460, bg: '#3A3244' },
}

export default function SketchCard({ s }: { s: (typeof sketches)[number] }) {
  const Component = s.component
  const fixedSize = FIXED_SIZE[s.slug]

  return (
    <Link
      to={`/sketch/${s.slug}`}
      className="group rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] hover:border-white/20 transition-colors p-5 flex flex-col gap-3"
    >
      <div
        className={`relative h-28 rounded-lg flex items-center justify-center overflow-hidden pointer-events-none ${fixedSize ? '' : 'bg-black/60'}`}
        style={fixedSize ? { background: fixedSize.bg } : undefined}
      >
        {fixedSize ? (
          <div
            style={{
              width: fixedSize.width,
              height: fixedSize.height,
              transform: `scale(${112 / fixedSize.height})`,
            }}
          >
            <Component />
          </div>
        ) : (
          <div className="absolute inset-0">
            <Component />
          </div>
        )}
      </div>
      <div>
        <h2 className="font-medium">{s.title}</h2>
        <p className="text-sm text-white/50 mt-1">{s.description}</p>
      </div>
      <div className="flex gap-1.5 flex-wrap mt-auto">
        {s.tags.map((t) => (
          <span key={t} className="text-[11px] px-2 py-0.5 rounded-full bg-white/10 text-white/60">
            {t}
          </span>
        ))}
      </div>
    </Link>
  )
}
