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

    const drawSpeck = (fc: CanvasRenderingContext2D, x: number, y: number, size: number, alpha: number, seed: number) => {
      fc.save(); fc.globalAlpha = alpha
      fc.fillStyle = `rgba(75,71,65,${0.55 + rng(seed * 2.1) * 0.4})`
      const type = rng(seed * 3.7)
      if (type < 0.3) {
        const rx = size * (0.4 + rng(seed * 7.1) * 0.8), ry = size * (0.15 + rng(seed * 4.3) * 0.3)
        fc.translate(x, y); fc.rotate(rng(seed * 5.3) * Math.PI)
        fc.beginPath(); fc.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); fc.fill()
      } else if (type < 0.55) {
        const pts = 4 + Math.floor(rng(seed * 6.1) * 3)
        fc.beginPath()
        for (let p = 0; p < pts; p++) {
          const a = (p / pts) * Math.PI * 2 + rng(seed + p * 1.3) * 0.6, r = size * (0.3 + rng(seed + p * 2.7) * 0.7)
          p === 0 ? fc.moveTo(x + r * Math.cos(a), y + r * Math.sin(a)) : fc.lineTo(x + r * Math.cos(a), y + r * Math.sin(a))
        }
        fc.closePath(); fc.fill()
      } else if (type < 0.75) {
        const angle = rng(seed * 8.2) * Math.PI, len = size * (0.8 + rng(seed * 3.1) * 1.8)
        fc.lineCap = 'round'; fc.lineWidth = size * (0.3 + rng(seed * 4.4) * 0.5)
        fc.strokeStyle = `rgba(75,71,65,${0.5 + rng(seed * 1.7) * 0.4})`
        fc.beginPath()
        fc.moveTo(x - Math.cos(angle) * len * 0.5, y - Math.sin(angle) * len * 0.5)
        fc.lineTo(x + Math.cos(angle) * len * 0.5, y + Math.sin(angle) * len * 0.5)
        fc.stroke()
      } else {
        const rx = size * (0.5 + rng(seed * 2.9) * 0.6), ry = size * (0.3 + rng(seed * 6.7) * 0.5)
        fc.translate(x, y); fc.rotate(rng(seed * 9.1) * Math.PI)
        fc.beginPath(); fc.ellipse(rng(seed * 3.3) * size * 0.3, 0, rx, ry, 0, 0, Math.PI * 2); fc.fill()
      }
      fc.restore()
    }

    const buildFog = () => {
      fCtx.clearRect(0, 0, W, H)
      fCtx.fillStyle = 'rgba(222,217,208,0.95)'
      fCtx.fillRect(0, 0, W, H)
      const g1 = fCtx.createRadialGradient(W, 0, 0, W, 0, W * 1.1)
      g1.addColorStop(0, 'rgba(200,160,155,0.15)'); g1.addColorStop(1, 'rgba(0,0,0,0)')
      fCtx.fillStyle = g1; fCtx.fillRect(0, 0, W, H)
      const cx = W * 0.65, cy = H * 0.65, areaR = 100
      for (let i = 0; i < 200; i++) {
        const angle = rng(i * 3.1) * Math.PI * 2, dist = rng(i * 7.3) * areaR
        drawSpeck(fCtx, cx + Math.cos(angle) * dist, cy + Math.sin(angle) * dist, 0.4 + rng(i * 5.9) * 1.8, 0.18 + rng(i * 9.2) * 0.44, i * 13.7 + 1.1)
      }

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

    const scx = W * 0.64, scy = H * 0.64
    const stars = [messyStar(scx - 22, scy - 22, 26, 1), messyStar(scx + 30, scy - 6, 19, 7), messyStar(scx + 3, scy + 30, 14, 13)]
    let allStrokes = stars.map(pts => ({ pts, t: 0 }))
    let current = 0, done = false

    const eraseSegment = (x: number, y: number, pressure: number) => {
      const r = 3.5 + pressure * 2.5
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

    const drawBehind = () => {
      ctx.fillStyle = '#EEEAE4'; ctx.fillRect(0, 0, W, H)
      const r1 = ctx.createRadialGradient(W, 0, 0, W, 0, W * 1.1)
      r1.addColorStop(0, 'rgba(200,160,155,0.18)'); r1.addColorStop(1, 'rgba(0,0,0,0)')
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

      // Fingertip only while drawing
      if (!done && current < allStrokes.length) {
        const [fx, fy] = getTip(allStrokes[current].pts, allStrokes[current].t)
        const sg = ctx.createRadialGradient(fx, fy, 0, fx, fy, 9)
        sg.addColorStop(0, 'rgba(215,210,200,0.35)'); sg.addColorStop(1, 'rgba(215,210,200,0)')
        ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(fx, fy, 9, 0, Math.PI * 2); ctx.fill()
      }

      if (!done) requestAnimationFrame(frame)
    }

    requestAnimationFrame(frame)

    return () => {
      // no-op cleanup
    }
  }, [])

  return (
    <div className="h-full w-full flex items-center justify-center">
      <canvas ref={canvasRef} className="w-full h-full" style={{ display: 'block' }} />
    </div>
  )
}
