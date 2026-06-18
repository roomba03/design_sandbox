// Root app shell that renders routing and the global Leva control panel.
// -- this file decides which screen is shown and keeps the toolbar visible.
import { Routes, Route } from 'react-router-dom'
import { Leva } from 'leva'
import Gallery from './components/Gallery'
import SketchFrame from './components/SketchFrame'
import Scratchpad from './scratchpad/Scratchpad'

export default function App() {
  return (
    <div className="h-screen w-screen">
      <Leva collapsed theme={{ colors: { accent1: '#bc8cff' } }} />
      <Routes>
        <Route path="/" element={<Gallery />} />
        <Route path="/sketch/:slug" element={<SketchFrame />} />
        <Route path="/scratchpad" element={<Scratchpad />} />
      </Routes>
    </div>
  )
}
