// Gallery screen showing all registered sketches with navigation links.
// -- this page shows the list of sketches so someone can pick one to open.
import { Link } from 'react-router-dom'
import { sketches, getFolders, folderSlug } from '../sketches/registry'
import FolderIcon from './FolderIcon'
import SketchCard from './SketchCard'

export default function Gallery() {
  const loose = sketches.filter((s) => !s.folder)
  const folders = getFolders()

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
        {loose.map((s) => (
          <SketchCard key={s.slug} s={s} />
        ))}
      </div>

      {folders.size > 0 && (
        <section className="max-w-5xl mx-auto mt-14">
          <h2 className="text-sm font-medium uppercase tracking-wide text-white/40 mb-1">Folders</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[...folders.entries()].map(([name, items]) => (
              <Link
                key={name}
                to={`/folder/${folderSlug(name)}`}
                className="group flex flex-col items-center justify-center gap-3"
              >
                <FolderIcon className="w-80 h-64" />
                <div className="text-center">
                  <h2 className="font-medium">{name}</h2>
                  <p className="text-sm text-white/50 mt-1">
                    {items.length} {items.length === 1 ? 'sketch' : 'sketches'}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
