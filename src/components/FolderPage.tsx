// Folder screen showing the sketches stored inside one folder.
// -- this page shows everything grouped under a single folder from the gallery.
import { Link, useParams } from 'react-router-dom'
import { getFolderBySlug } from '../sketches/registry'
import SketchCard from './SketchCard'

export default function FolderPage() {
  const { slug = '' } = useParams()
  const folder = getFolderBySlug(slug)

  if (!folder) {
    return (
      <div className="min-h-full bg-[#0a0a0c] text-[#e7e6ea] px-8 py-12">
        <div className="max-w-5xl mx-auto">
          <Link to="/" className="text-sm text-white/50 hover:text-white transition-colors">
            ← all sketches
          </Link>
          <p className="mt-6 text-white/60">Folder "{slug}" not found.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-full bg-[#0a0a0c] text-[#e7e6ea] px-8 py-12">
      <div className="max-w-5xl mx-auto">
        <Link to="/" className="text-sm text-white/50 hover:text-white transition-colors">
          ← all sketches
        </Link>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {folder.items.map((s) => (
            <SketchCard key={s.slug} s={s} />
          ))}
        </div>
      </div>
    </div>
  )
}
