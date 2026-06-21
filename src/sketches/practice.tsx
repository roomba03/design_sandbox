import { useEffect, useRef } from 'react'
import { createNoise2D } from 'simplex-noise'

interface Firefly {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  phase: number
  flickerSpeed: number
  hue: number
}

interface Pulse {
  x: number
  y: number
  radius: number
  speed: number
  phase: number
  hue: number
}

export default function Practice() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouse = useRef({ x: 0, y: 0, active: false })

  useEffect(() => {
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    const noise2D = createNoise2D()
    let raf = 0
    let t = 0

    const resize = () => {
      canvas.width = canvas.clientWidth
      canvas.height = canvas.clientHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const fireflies: Firefly[] = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: 0,
      vy: 0,
      size: Math.random() * 1 + 0.8,
      phase: Math.random() * Math.PI * 2,
      flickerSpeed: Math.random() * 1.5 + 0.5,
      hue: Math.random() * 30 + 325, // rosy pink range
    }))

    const pulses: Pulse[] = Array.from({ length: 5 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 180 + 140,
      speed: Math.random() * 0.25 + 0.1,
      phase: Math.random() * Math.PI * 2,
      hue: Math.random() * 30 + 325,
    }))

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouse.current = { x: e.clientX - rect.left, y: e.clientY - rect.top, active: true }
    }
    const onLeave = () => (mouse.current.active = false)
    canvas.addEventListener('mousemove', onMove)
    canvas.addEventListener('mouseleave', onLeave)

    const drawTitle = () => {
      ctx.save()
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.font = 'bold 48px sans-serif'
      const pulse = Math.sin(t * 1.2) * 0.15 + 0.85
      ctx.shadowColor = `rgba(255, 110, 170, ${pulse})`
      ctx.shadowBlur = 30
      ctx.fillStyle = `rgba(255, 200, 220, ${pulse})`
      ctx.fillText('firefly fund', canvas.width / 2, canvas.height / 2)
      ctx.restore()
    }

    const loop = () => {
      t += 0.01

      // night sky background with soft vignette
      const bg = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        0,
        canvas.width / 2,
        canvas.height / 2,
        Math.max(canvas.width, canvas.height) * 0.7
      )
      bg.addColorStop(0, '#0a1410')
      bg.addColorStop(1, '#020403')
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // gentle ambient pulses drifting in the background
      for (const p of pulses) {
        const beat = Math.sin(t * p.speed + p.phase) * 0.5 + 0.5
        const alpha = 0.05 + beat * 0.1
        const r = p.radius * (0.85 + beat * 0.25)
        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r)
        glow.addColorStop(0, `hsla(${p.hue}, 90%, 70%, ${alpha})`)
        glow.addColorStop(1, `hsla(${p.hue}, 90%, 60%, 0)`)
        ctx.fillStyle = glow
        ctx.beginPath()
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2)
        ctx.fill()
      }

      for (const f of fireflies) {
        const angle = noise2D(f.x * 0.003, f.y * 0.003 + t * 0.3) * Math.PI * 2
        f.vx += Math.cos(angle) * 0.025
        f.vy += Math.sin(angle) * 0.025

        if (mouse.current.active) {
          const dx = mouse.current.x - f.x
          const dy = mouse.current.y - f.y
          const dist = Math.hypot(dx, dy) + 0.001
          if (dist < 160) {
            f.vx += (dx / dist) * 0.08
            f.vy += (dy / dist) * 0.08
          }
        }

        f.vx *= 0.9
        f.vy *= 0.9
        f.x += f.vx
        f.y += f.vy

        if (f.x < 0) f.x = canvas.width
        if (f.x > canvas.width) f.x = 0
        if (f.y < 0) f.y = canvas.height
        if (f.y > canvas.height) f.y = 0

        const flicker = Math.sin(t * f.flickerSpeed + f.phase) * 0.5 + 0.5
        const alpha = 0.2 + flicker * 0.8
        const glowSize = f.size * (2.5 + flicker * 3)

        const glow = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, glowSize)
        glow.addColorStop(0, `hsla(${f.hue}, 100%, 75%, ${alpha})`)
        glow.addColorStop(1, `hsla(${f.hue}, 100%, 60%, 0)`)
        ctx.fillStyle = glow
        ctx.beginPath()
        ctx.arc(f.x, f.y, glowSize, 0, Math.PI * 2)
        ctx.fill()

        ctx.fillStyle = `hsla(${f.hue}, 100%, 90%, ${alpha})`
        ctx.beginPath()
        ctx.arc(f.x, f.y, f.size, 0, Math.PI * 2)
        ctx.fill()
      }

      drawTitle()

      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('mousemove', onMove)
      canvas.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <div className="h-full w-full bg-black">
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  )
}
