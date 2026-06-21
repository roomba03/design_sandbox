// Spider-Verse-inspired poster collage — paper grain, halftone, duotone panels,
// a crouched silhouette with motion echo, comic captions, and bold typography.
import { useEffect, useRef } from 'react'

interface Grain {
  x: number
  y: number
  size: number
  alpha: number
}

interface Patch {
  x: number
  y: number
  w: number
  h: number
  rot: number
  shade: number
}

export default function Spiderman() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    let raf = 0
    let t = 0

    const rng = (s: number) => {
      const x = Math.sin(s) * 43758.5453
      return x - Math.floor(x)
    }

    const resize = () => {
      canvas.width = canvas.clientWidth
      canvas.height = canvas.clientHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const grains: Grain[] = Array.from({ length: 900 }, (_, i) => ({
      x: rng(i * 3.3) ,
      y: rng(i * 7.9),
      size: rng(i * 5.1) * 1.4 + 0.3,
      alpha: rng(i * 9.4) * 0.18,
    }))

    const patches: Patch[] = Array.from({ length: 4 }, (_, i) => ({
      x: rng(i * 11.1 + 2) * 0.7 + 0.1,
      y: rng(i * 13.4 + 2) * 0.6 + 0.1,
      w: rng(i * 4.4 + 2) * 0.25 + 0.18,
      h: rng(i * 8.8 + 2) * 0.35 + 0.2,
      rot: (rng(i * 6.6 + 2) - 0.5) * 0.3,
      shade: rng(i * 2.2 + 2) * 0.06 - 0.03,
    }))

    const drawPaperBackground = (w: number, h: number) => {
      ctx.fillStyle = '#e7e0cf'
      ctx.fillRect(0, 0, w, h)

      // collage paper patches
      for (const p of patches) {
        ctx.save()
        ctx.translate((p.x + p.w / 2) * w, (p.y + p.h / 2) * h)
        ctx.rotate(p.rot)
        const shadeVal = 231 + Math.round(p.shade * 255)
        ctx.fillStyle = `rgba(${shadeVal}, ${shadeVal - 6}, ${shadeVal - 30}, 0.55)`
        ctx.fillRect((-p.w / 2) * w, (-p.h / 2) * h, p.w * w, p.h * h)
        ctx.restore()
      }

      // paper grain speckle
      for (const g of grains) {
        ctx.fillStyle = `rgba(60, 50, 35, ${g.alpha})`
        ctx.fillRect(g.x * w, g.y * h, g.size, g.size)
      }
    }

    const drawHalftonePanel = (x: number, y: number, w: number, h: number) => {
      ctx.save()
      ctx.beginPath()
      ctx.rect(x, y, w, h)
      ctx.clip()
      ctx.fillStyle = 'rgba(120, 110, 90, 0.18)'
      ctx.fillRect(x, y, w, h)
      const step = 9
      for (let yy = y; yy < y + h; yy += step) {
        for (let xx = x; xx < x + w; xx += step) {
          const distFromCenter = Math.hypot(xx - (x + w * 0.3), yy - (y + h * 0.5)) / (w * 0.8)
          const r = Math.max(0.5, 3.2 * (1 - distFromCenter))
          ctx.fillStyle = 'rgba(40, 35, 25, 0.55)'
          ctx.beginPath()
          ctx.arc(xx, yy, r, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      ctx.restore()
    }

    const drawBuildingPanel = (x: number, y: number, w: number, h: number, duotone: 'rose' | 'mono') => {
      ctx.save()
      ctx.beginPath()
      ctx.rect(x, y, w, h)
      ctx.clip()
      const grad = ctx.createLinearGradient(x, y, x, y + h)
      if (duotone === 'rose') {
        grad.addColorStop(0, '#caa191')
        grad.addColorStop(1, '#8a5a52')
      } else {
        grad.addColorStop(0, '#bdb6a6')
        grad.addColorStop(1, '#6f6a5c')
      }
      ctx.fillStyle = grad
      ctx.fillRect(x, y, w, h)

      // window grid to suggest building facade
      const cols = 6
      const rows = Math.max(4, Math.round(h / 22))
      ctx.strokeStyle = duotone === 'rose' ? 'rgba(50,25,20,0.35)' : 'rgba(20,20,15,0.35)'
      ctx.lineWidth = 1
      for (let c = 1; c < cols; c++) {
        const lx = x + (w / cols) * c
        ctx.beginPath()
        ctx.moveTo(lx, y)
        ctx.lineTo(lx, y + h)
        ctx.stroke()
      }
      for (let r = 1; r < rows; r++) {
        const ly = y + (h / rows) * r
        ctx.beginPath()
        ctx.moveTo(x, ly)
        ctx.lineTo(x + w, ly)
        ctx.stroke()
      }
      ctx.restore()
      ctx.strokeStyle = 'rgba(30,25,20,0.5)'
      ctx.lineWidth = 2
      ctx.strokeRect(x, y, w, h)
    }

    // crouched action-pose limb segments in local space (origin at planted hand)
    type Seg = { from: [number, number]; to: [number, number]; width: number; color: 'red' | 'blue' | 'dark' }
    const buildFigure = (): Seg[] => [
      // back leg, extended behind
      { from: [10, -55], to: [38, -46], width: 13, color: 'blue' },
      { from: [38, -46], to: [58, -58], width: 11, color: 'blue' },
      // front leg, planted
      { from: [10, -55], to: [16, -26], width: 14, color: 'blue' },
      { from: [16, -26], to: [4, -2], width: 12, color: 'blue' },
      // torso
      { from: [10, -55], to: [-22, -64], width: 20, color: 'red' },
      // planted arm
      { from: [-22, -64], to: [-14, -34], width: 11, color: 'red' },
      { from: [-14, -34], to: [0, 0], width: 9, color: 'red' },
      // raised arm
      { from: [-22, -64], to: [4, -76], width: 10, color: 'red' },
      { from: [4, -76], to: [26, -68], width: 8, color: 'red' },
    ]

    // joints rounded out so abutting limb segments read as one solid silhouette
    const joints: { at: [number, number]; r: number; color: 'red' | 'blue' }[] = [
      { at: [10, -55], r: 10, color: 'blue' },
      { at: [-22, -64], r: 10, color: 'red' },
      { at: [38, -46], r: 6.5, color: 'blue' },
      { at: [16, -26], r: 7, color: 'blue' },
      { at: [-14, -34], r: 5.5, color: 'red' },
      { at: [4, -76], r: 5, color: 'red' },
      { at: [58, -58], r: 5.5, color: 'blue' },
      { at: [4, -2], r: 6, color: 'blue' },
      { at: [0, 0], r: 4.5, color: 'red' },
      { at: [26, -68], r: 4, color: 'red' },
    ]

    const drawFigure = (cx: number, cy: number, scale: number, angle: number, ghost: boolean) => {
      const segs = buildFigure()
      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(angle)
      ctx.scale(scale, scale)
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'

      for (const s of segs) {
        ctx.beginPath()
        ctx.moveTo(s.from[0], s.from[1])
        ctx.lineTo(s.to[0], s.to[1])
        ctx.lineWidth = s.width
        if (ghost) {
          ctx.strokeStyle = 'rgba(40, 38, 45, 0.32)'
        } else {
          ctx.strokeStyle = s.color === 'red' ? '#a4222a' : '#1c3a78'
        }
        ctx.stroke()
      }

      for (const j of joints) {
        ctx.beginPath()
        ctx.arc(j.at[0], j.at[1], j.r, 0, Math.PI * 2)
        ctx.fillStyle = ghost ? 'rgba(40, 38, 45, 0.32)' : j.color === 'red' ? '#a4222a' : '#1c3a78'
        ctx.fill()
      }

      // head
      ctx.beginPath()
      ctx.arc(-30, -78, 13, 0, Math.PI * 2)
      ctx.fillStyle = ghost ? 'rgba(40, 38, 45, 0.32)' : '#a4222a'
      ctx.fill()

      if (!ghost) {
        // eye lenses
        ctx.fillStyle = '#f1ead8'
        ctx.beginPath()
        ctx.ellipse(-35, -82, 6, 4, -0.4, 0, Math.PI * 2)
        ctx.fill()
        ctx.beginPath()
        ctx.ellipse(-24, -80, 5.5, 4, 0.3, 0, Math.PI * 2)
        ctx.fill()

        // web-line texture across torso/head
        ctx.strokeStyle = 'rgba(20, 16, 14, 0.4)'
        ctx.lineWidth = 1
        for (let i = -1; i <= 1; i++) {
          ctx.beginPath()
          ctx.moveTo(-50, -90 + i * 14)
          ctx.quadraticCurveTo(-10, -70 + i * 10, 20, -85 + i * 12)
          ctx.stroke()
        }
      }

      ctx.restore()
    }

    const drawRipples = (cx: number, cy: number, scale: number, breathe: number) => {
      ctx.save()
      ctx.translate(cx, cy)
      for (let i = 0; i < 4; i++) {
        const r = (40 + i * 26) * scale * breathe
        ctx.beginPath()
        ctx.ellipse(0, 0, r, r * 0.32, 0, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(224, 138, 60, ${0.5 - i * 0.1})`
        ctx.lineWidth = 3
        ctx.stroke()
      }
      ctx.restore()
    }

    const drawSpiderLogo = (x: number, y: number, size: number) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.strokeStyle = '#7a1620'
      ctx.lineWidth = size * 0.07
      ctx.beginPath()
      ctx.roundRect(-size / 2, -size / 2, size, size, size * 0.18)
      ctx.stroke()

      ctx.fillStyle = '#7a1620'
      ctx.strokeStyle = '#7a1620'
      ctx.lineWidth = size * 0.05
      ctx.beginPath()
      ctx.ellipse(0, size * 0.05, size * 0.14, size * 0.22, 0, 0, Math.PI * 2)
      ctx.fill()
      for (let i = 0; i < 8; i++) {
        const side = i < 4 ? -1 : 1
        const idx = i % 4
        const angle = -0.9 + idx * 0.55
        ctx.beginPath()
        ctx.moveTo(0, -size * 0.05)
        ctx.lineTo(side * size * 0.4 * Math.cos(angle * 0.6 + 0.4), -size * 0.05 + size * 0.32 * Math.sin(angle))
        ctx.stroke()
      }
      ctx.restore()
    }

    const drawCaptionBox = (x: number, y: number, w: number, h: number, text: string) => {
      ctx.save()
      ctx.shadowColor = 'rgba(0,0,0,0.35)'
      ctx.shadowBlur = 6
      ctx.shadowOffsetX = 3
      ctx.shadowOffsetY = 4
      ctx.fillStyle = '#c7c25a'
      ctx.fillRect(x, y, w, h)
      ctx.restore()
      ctx.strokeStyle = '#1c1a14'
      ctx.lineWidth = 2.5
      ctx.strokeRect(x, y, w, h)

      ctx.fillStyle = '#1c1a14'
      ctx.font = 'bold 15px sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(text, x + w / 2, y + h / 2)
    }

    const drawTitle = (w: number, h: number) => {
      ctx.save()
      ctx.font = `bold ${Math.max(32, w * 0.07)}px monospace`
      ctx.textAlign = 'left'
      ctx.textBaseline = 'top'
      ctx.lineWidth = 2.5
      ctx.strokeStyle = '#3a352a'
      ctx.strokeText('SPIDER-MAN', w * 0.18, h * 0.03)
      ctx.restore()
    }

    const drawBottomLeft = (w: number, h: number) => {
      ctx.save()
      ctx.font = `bold ${Math.max(22, w * 0.045)}px sans-serif`
      ctx.fillStyle = '#161a33'
      ctx.textAlign = 'left'
      ctx.textBaseline = 'alphabetic'
      const lineHeight = Math.max(26, w * 0.05)
      const baseY = h * 0.84
      ctx.fillText('your', w * 0.06, baseY)
      ctx.fillText('friendly', w * 0.06, baseY + lineHeight)
      ctx.fillText('neighborhood.', w * 0.06, baseY + lineHeight * 2)
      ctx.restore()
    }

    const drawBlurb = (w: number, h: number) => {
      ctx.save()
      ctx.font = `${Math.max(12, w * 0.018)}px sans-serif`
      ctx.fillStyle = '#1c1a14'
      ctx.textAlign = 'left'
      const lines = [
        'Some days you fall further than',
        'you meant to. Then you spread',
        'your arms, trust the city below,',
        'and remember why you put',
        'on the mask in the first place.',
      ]
      const lineHeight = Math.max(15, w * 0.022)
      const startY = h * 0.82
      lines.forEach((line, i) => ctx.fillText(line, w * 0.62, startY + i * lineHeight))
      ctx.restore()
    }

    const loop = () => {
      t += 0.012
      const w = canvas.width
      const h = canvas.height

      drawPaperBackground(w, h)
      drawHalftonePanel(w * 0.04, h * 0.22, w * 0.32, h * 0.5)
      drawBuildingPanel(w * 0.66, h * 0.08, w * 0.3, h * 0.32, 'rose')
      drawBuildingPanel(w * 0.66, h * 0.42, w * 0.3, h * 0.28, 'mono')

      const cx = w * 0.46
      const cy = h * 0.58
      const scale = Math.min(w, h) / 480
      const breathe = Math.sin(t * 1.4) * 0.04 + 1

      drawRipples(cx, cy + 8 * scale, scale, breathe)

      // ground shadow
      ctx.save()
      ctx.beginPath()
      ctx.ellipse(cx, cy + 6 * scale, 50 * scale, 14 * scale, 0, 0, Math.PI * 2)
      ctx.fillStyle = 'rgba(20, 16, 12, 0.25)'
      ctx.fill()
      ctx.restore()

      drawFigure(cx - 26 * scale, cy - 22 * scale, scale * 0.95, -0.12, true)
      drawFigure(cx, cy, scale, -0.08, false)

      drawCaptionBox(w * 0.5, h * 0.32, w * 0.3, h * 0.07, 'ONE MORE LEAP...')
      drawCaptionBox(w * 0.53, h * 0.5, w * 0.27, h * 0.07, 'HERE WE GO AGAIN.')

      drawSpiderLogo(w * 0.08, h * 0.08, Math.max(40, w * 0.06))
      drawTitle(w, h)
      drawBottomLeft(w, h)
      drawBlurb(w, h)

      // vignette for poster depth
      const vg = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.4, w / 2, h / 2, Math.max(w, h) * 0.75)
      vg.addColorStop(0, 'rgba(0,0,0,0)')
      vg.addColorStop(1, 'rgba(20,15,10,0.25)')
      ctx.fillStyle = vg
      ctx.fillRect(0, 0, w, h)

      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div className="h-full w-full bg-black">
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  )
}
