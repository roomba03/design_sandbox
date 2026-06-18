// Live in-browser editor for quick JSX/animation experiments and exportable sketch code.
// -- this file gives you a live editor where you can type sketch code and see it immediately.
import { useEffect, useRef, useState } from 'react'
import { LiveProvider, LivePreview, LiveError } from 'react-live'
import CodeMirror from '@uiw/react-codemirror'
import { javascript } from '@codemirror/lang-javascript'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { Link } from 'react-router-dom'
import { snippets } from './snippets'

const STORAGE_KEY = 'scratchpad-code'

const scope = { useState, useEffect, useRef, motion, AnimatePresence, gsap }

function buildExport(code: string): string {
  const match = code.match(/render\(\s*<(\w+)/)
  const componentName = match?.[1] ?? 'Sketch'
  const body = code.replace(/render\([^)]*\)\s*;?\s*$/, '').trim()
  return `import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'

${body}

export default ${componentName}
`
}

export default function Scratchpad() {
  const [code, setCode] = useState(() => localStorage.getItem(STORAGE_KEY) ?? snippets[0].code)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, code)
  }, [code])

  function exportToFile() {
    const fileContent = buildExport(code)
    const blob = new Blob([fileContent], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'new-sketch.tsx'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="h-full w-full flex flex-col bg-black text-white">
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 text-sm">
        <Link to="/" className="hover:text-white/80 transition-colors">
          ← gallery
        </Link>
        <span className="font-medium">Scratchpad</span>
        <div className="flex items-center gap-2">
          <select
            className="bg-white/5 border border-white/15 rounded px-2 py-1 text-xs"
            onChange={(e) => {
              const snippet = snippets.find((s) => s.name === e.target.value)
              if (snippet) setCode(snippet.code)
            }}
            defaultValue=""
          >
            <option value="" disabled>
              load snippet…
            </option>
            {snippets.map((s) => (
              <option key={s.name} value={s.name}>
                {s.name}
              </option>
            ))}
          </select>
          <button
            onClick={exportToFile}
            className="px-3 py-1 rounded bg-[#bc8cff] text-black text-xs font-medium hover:opacity-90"
          >
            export as sketch file
          </button>
        </div>
      </div>

      <LiveProvider code={code} scope={scope} noInline>
        <div className="flex-1 min-h-0 grid grid-cols-2">
          <div className="overflow-auto border-r border-white/10">
            <CodeMirror
              value={code}
              onChange={setCode}
              theme="dark"
              extensions={[javascript({ jsx: true })]}
              height="100%"
              style={{ height: '100%', fontSize: 13 }}
            />
          </div>
          <div className="relative bg-black overflow-auto">
            <LivePreview style={{ height: '100%', width: '100%' }} />
            <LiveError className="absolute bottom-0 left-0 right-0 bg-red-950/90 text-red-300 text-xs p-2 font-mono whitespace-pre-wrap" />
          </div>
        </div>
      </LiveProvider>
    </div>
  )
}
