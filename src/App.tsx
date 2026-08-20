// Root app shell that renders routing and the global Leva control panel.
// -- this file decides which screen is shown and keeps the toolbar visible.
import { Routes, Route, useLocation } from 'react-router-dom'
import { Leva } from 'leva'
import Gallery from './components/Gallery'
import FolderPage from './components/FolderPage'
import SketchFrame from './components/SketchFrame'
import Scratchpad from './scratchpad/Scratchpad'

export default function App() {
  const location = useLocation()
  const showLeva = location.pathname.startsWith('/sketch/')

  return (
    <div className="h-screen w-screen">
      <Leva collapsed hidden={!showLeva} theme={{ colors: { accent1: '#bc8cff' } }} />
      <Routes>
        <Route path="/" element={<Gallery />} />
        <Route path="/folder/:slug" element={<FolderPage />} />
        <Route path="/sketch/:slug" element={<SketchFrame />} />
        <Route path="/scratchpad" element={<Scratchpad />} />
      </Routes>
    </div>
  )
}
