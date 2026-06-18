// Prebuilt live code snippets used by the scratchpad editor for rapid prototyping.
// -- this file stores small starter examples you can load into the live editor.
export interface Snippet {
  name: string
  code: string
}

export const snippets: Snippet[] = [
  {
    name: 'hover scale',
    code: `function Sketch() {
  const [hovered, setHovered] = useState(false)
  return (
    <div style={{ height: '100%', width: '100%', background: 'black', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <motion.div
        animate={{ scale: hovered ? 1.4 : 1, rotate: hovered ? 45 : 0 }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{ height: 120, width: 120, borderRadius: 24, background: '#58a6ff' }}
      />
    </div>
  )
}

render(<Sketch />)`,
  },
  {
    name: 'gsap pulse',
    code: `function Sketch() {
  const ref = useRef(null)
  useEffect(() => {
    const tween = gsap.to(ref.current, {
      scale: 1.3,
      duration: 0.6,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })
    return () => tween.kill()
  }, [])

  return (
    <div style={{ height: '100%', width: '100%', background: 'black', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div ref={ref} style={{ height: 100, width: 100, borderRadius: '50%', background: '#7ee787' }} />
    </div>
  )
}

render(<Sketch />)`,
  },
  {
    name: 'staggered grid',
    code: `function Sketch() {
  const items = Array.from({ length: 24 })
  return (
    <div style={{ height: '100%', width: '100%', background: 'black', display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 8, padding: 24 }}>
      {items.map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.03, type: 'spring', stiffness: 200 }}
          style={{ aspectRatio: '1', borderRadius: 8, background: '#bc8cff' }}
        />
      ))}
    </div>
  )
}

render(<Sketch />)`,
  },
]
