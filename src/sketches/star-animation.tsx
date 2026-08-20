// Fog window drawing animation — finger traces stars to reveal surface beneath.
// Reference implementation converted to React + TypeScript.
import { useEffect, useRef } from 'react'

export default function StarAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!

    // Resize once to container size
    const wrap = canvas.parentElement as HTMLElement | null
    if (wrap) {
      canvas.width = wrap.offsetWidth
      canvas.height = wrap.offsetHeight
    }

    const W = canvas.width
    const H = canvas.height

    const fog = document.createElement('canvas')
    fog.width = W
    fog.height = H
    const fCtx = fog.getContext('2d')!

    const rng = (s: number) => {
      let x = Math.sin(s) * 43758.5453
      return x - Math.floor(x)
    }

    const buildFog = () => {
      fCtx.clearRect(0, 0, W, H)
      fCtx.fillStyle = 'rgba(150,180,205,0.95)'
      fCtx.fillRect(0, 0, W, H)
      const g1 = fCtx.createRadialGradient(W, 0, 0, W, 0, W * 1.1)
      g1.addColorStop(0, 'rgba(60,100,150,0.2)'); g1.addColorStop(1, 'rgba(0,0,0,0)')
      fCtx.fillStyle = g1; fCtx.fillRect(0, 0, W, H)

      // Radial mask — dissolves fog toward top-left corner
      fCtx.globalCompositeOperation = 'destination-in'
      const mask = fCtx.createRadialGradient(W, H, W * 0.18, W, H, W * 0.92)
      mask.addColorStop(0, 'rgba(0,0,0,1)')
      mask.addColorStop(0.55, 'rgba(0,0,0,0.9)')
      mask.addColorStop(0.8, 'rgba(0,0,0,0.4)')
      mask.addColorStop(1, 'rgba(0,0,0,0)')
      fCtx.fillStyle = mask; fCtx.fillRect(0, 0, W, H)
      fCtx.globalCompositeOperation = 'source-over'
    }

    buildFog()

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t

    const messyStar = (cx: number, cy: number, size: number, seed: number): [number, number][] => {
      const pts: [number, number][] = []
      for (let i = 0; i < 11; i++) {
        const angle = (i * Math.PI) / 5 - Math.PI / 2, isOuter = i % 2 === 0
        const r = isOuter ? size * (0.82 + rng(seed + i) * 0.36) : size * (0.22 + rng(seed + i + 0.5) * 0.22)
        const wa = angle + (rng(seed + i * 7) - 0.5) * 0.32
        pts.push([cx + r * Math.cos(wa) + (rng(seed + i * 3) - 0.5) * size * 0.14, cy + r * Math.sin(wa) + (rng(seed + i * 5) - 0.5) * size * 0.14])
      }
      pts.push(pts[0]); return pts
    }

    // Star sizes/offsets were tuned against a full-size ~800px-tall view —
    // scale them to the actual canvas height so they still fit (rather than
    // crop) in a short container like a gallery thumbnail.
    const scale = Math.max(H / 800, 0.5)

    const scx = W * 0.5, scy = H * 0.5
    const stars = [
      messyStar(scx - 31 * scale, scy - 31 * scale, 36 * scale, 1),
      messyStar(scx + 42 * scale, scy - 8 * scale, 27 * scale, 7),
      messyStar(scx + 4 * scale, scy + 42 * scale, 20 * scale, 13),
    ]
    let allStrokes = stars.map(pts => ({ pts, t: 0 }))
    let current = 0, done = false

    const eraseSegment = (x: number, y: number, pressure: number) => {
      const r = (3.5 + pressure * 2.5) * scale
      fCtx.save(); fCtx.globalCompositeOperation = 'destination-out'
      const g = fCtx.createRadialGradient(x, y, 0, x, y, r)
      g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.5, 'rgba(0,0,0,0.9)')
      g.addColorStop(0.85, 'rgba(0,0,0,0.28)'); g.addColorStop(1, 'rgba(0,0,0,0)')
      fCtx.fillStyle = g; fCtx.beginPath(); fCtx.arc(x, y, r, 0, Math.PI * 2); fCtx.fill()
      fCtx.restore()
    }

    const getTip = (pts: [number, number][], t: number) => {
      const total = pts.length - 1, end = Math.min(t * total, total - 0.0001), i = Math.floor(end)
      return [lerp(pts[i][0], pts[Math.min(i + 1, total)][0], end - i), lerp(pts[i][1], pts[Math.min(i + 1, total)][1], end - i)]
    }

    const sparkles = Array.from({ length: 55 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      size: Math.random() * 0.7 + 0.3,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 1.4 + 0.6,
    }))

    const drawSparkles = (time: number) => {
      for (const sp of sparkles) {
        const twinkle = Math.sin(time * sp.speed + sp.phase) * 0.5 + 0.5
        const alpha = twinkle * twinkle * 0.5
        if (alpha < 0.08) continue
        const r = sp.size * (0.6 + twinkle * 0.9)
        ctx.save()
        ctx.globalAlpha = alpha
        ctx.fillStyle = 'rgba(255,255,255,0.9)'
        ctx.beginPath(); ctx.arc(sp.x, sp.y, r, 0, Math.PI * 2); ctx.fill()
        if (twinkle > 0.85) {
          ctx.strokeStyle = 'rgba(255,255,255,0.6)'
          ctx.lineWidth = 0.5
          ctx.beginPath()
          ctx.moveTo(sp.x - r * 1.8, sp.y); ctx.lineTo(sp.x + r * 1.8, sp.y)
          ctx.moveTo(sp.x, sp.y - r * 1.8); ctx.lineTo(sp.x, sp.y + r * 1.8)
          ctx.stroke()
        }
        ctx.restore()
      }
    }

    const drawBehind = () => {
      ctx.fillStyle = '#A9C3D6'; ctx.fillRect(0, 0, W, H)
      const r1 = ctx.createRadialGradient(W, 0, 0, W, 0, W * 1.1)
      r1.addColorStop(0, 'rgba(60,100,150,0.22)'); r1.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = r1; ctx.fillRect(0, 0, W, H)
    }

    let last: number | null = null
    const frame = (ts: number) => {
      if (!last) last = ts
      const dt = Math.min(ts - last, 50); last = ts

      if (!done) {
        const s = allStrokes[current]
        const prev = s.t
        s.t = Math.min(s.t + dt * 0.0009, 1)
        const total = s.pts.length - 1
        const endPrev = prev * total, endNow = s.t * total
        const steps = Math.max(Math.ceil((endNow - endPrev) * 22), 1)
        for (let k = 0; k <= steps; k++) {
          const st = endPrev + (endNow - endPrev) * (k / steps)
          const si = Math.min(st, total - 0.0001), i = Math.floor(si), f = si - i
          const x = lerp(s.pts[i][0], s.pts[Math.min(i + 1, total)][0], f)
          const y = lerp(s.pts[i][1], s.pts[Math.min(i + 1, total)][1], f)
          eraseSegment(x, y, 0.3 + 0.7 * Math.abs(Math.sin(st * 1.8)))
        }
        if (s.t >= 1) { current++; if (current >= allStrokes.length) done = true }
      }

      ctx.clearRect(0, 0, W, H)
      drawBehind()
      ctx.drawImage(fog, 0, 0)
      drawSparkles(ts * 0.001)

      // Fingertip only while drawing
      if (!done && current < allStrokes.length) {
        const [fx, fy] = getTip(allStrokes[current].pts, allStrokes[current].t)
        const sg = ctx.createRadialGradient(fx, fy, 0, fx, fy, 9 * scale)
        sg.addColorStop(0, 'rgba(150,190,220,0.35)'); sg.addColorStop(1, 'rgba(150,190,220,0)')
        ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(fx, fy, 9 * scale, 0, Math.PI * 2); ctx.fill()
      }

      raf = requestAnimationFrame(frame)
    }

    let raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="h-full w-full flex items-center justify-center">
      <canvas ref={canvasRef} className="w-full h-full" style={{ display: 'block' }} />
    </div>
  )
}
