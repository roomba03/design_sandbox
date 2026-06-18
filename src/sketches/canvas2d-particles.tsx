// Canvas-based particle flow field sketch driven by simplex-noise and cursor interaction.
// -- this sketch draws moving pink dots that flow like a field and react to the mouse.
import { useEffect, useRef } from 'react'
import { createNoise3D } from 'simplex-noise'
import { useControls } from 'leva'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
}

export default function Canvas2DParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouse = useRef({ x: 0, y: 0, active: false })
  const { count, noiseScale, speed, fade } = useControls('canvas2d-particles', {
    count: { value: 600, min: 50, max: 2000, step: 50 },
    noiseScale: { value: 0.0025, min: 0.0005, max: 0.01, step: 0.0005 },
    speed: { value: 1.6, min: 0.2, max: 5, step: 0.1 },
    fade: { value: 0.08, min: 0.01, max: 0.3, step: 0.01 },
  })

  useEffect(() => {
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    const noise3D = createNoise3D()
    let raf = 0
    let t = 0

    const resize = () => {
      canvas.width = canvas.clientWidth
      canvas.height = canvas.clientHeight
    }
    resize()
    window.addEventListener('resize', resize)

    let particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: 0,
      vy: 0,
    }))

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouse.current = { x: e.clientX - rect.left, y: e.clientY - rect.top, active: true }
    }
    const onLeave = () => (mouse.current.active = false)
    canvas.addEventListener('mousemove', onMove)
    canvas.addEventListener('mouseleave', onLeave)

    ctx.fillStyle = 'black'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    const loop = () => {
      t += 0.003
      ctx.fillStyle = `rgba(0,0,0,${fade})`
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      for (const p of particles) {
        const angle = noise3D(p.x * noiseScale, p.y * noiseScale, t) * Math.PI * 4
        p.vx += Math.cos(angle) * 0.06
        p.vy += Math.sin(angle) * 0.06

        if (mouse.current.active) {
          const dx = p.x - mouse.current.x
          const dy = p.y - mouse.current.y
          const dist = Math.hypot(dx, dy) + 0.001
          if (dist < 140) {
            p.vx += (dx / dist) * 0.8
            p.vy += (dy / dist) * 0.8
          }
        }

        p.vx *= 0.92
        p.vy *= 0.92
        p.x += p.vx * speed
        p.y += p.vy * speed

        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0

        ctx.fillStyle = '#ff66cc'
        ctx.fillRect(p.x, p.y, 1.6, 1.6)
      }

      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('mousemove', onMove)
      canvas.removeEventListener('mouseleave', onLeave)
    }
  }, [count, noiseScale, speed, fade])

  return (
    <div className="h-full w-full bg-black">
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  )
}
