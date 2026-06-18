// Gallery screen showing all registered sketches with navigation links.
// -- this page shows the list of sketches so someone can pick one to open.
import { Link } from 'react-router-dom'
import { sketches } from '../sketches/registry'

export default function Gallery() {
  return (
    <div className="min-h-full bg-[#0a0a0c] text-[#e7e6ea] px-8 py-12">
      <header className="max-w-5xl mx-auto mb-10 flex items-baseline justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Animation Playground</h1>
          <p className="text-sm text-white/50 mt-1">
            Sketchbook for animation &amp; motion graphics ideas, before they go into the real site.
          </p>
        </div>
        <Link
          to="/scratchpad"
          className="text-sm px-3 py-1.5 rounded-md border border-white/15 hover:bg-white/10 transition-colors"
        >
          Scratchpad →
        </Link>
      </header>

      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {sketches.map((s) => (
          <Link
            key={s.slug}
            to={`/sketch/${s.slug}`}
            className="group rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] hover:border-white/20 transition-colors p-5 flex flex-col gap-3"
          >
            <div className="h-28 rounded-lg bg-black/60 flex items-center justify-center overflow-hidden">
              <div className="h-10 w-10 rounded-full bg-white/20 group-hover:bg-white/40 group-hover:scale-110 transition-all" />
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
        ))}
      </div>
    </div>
  )
}
