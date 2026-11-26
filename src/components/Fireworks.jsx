import { useEffect, useRef } from 'react'

const COLORS = ['#ffd166', '#ff6b6b', '#4cc9f0', '#b5179e', '#80ed99', '#ff9f1c']

export default function Fireworks({ intensity = 1 }) {
  const canvasRef = useRef(null)
  const intensityRef = useRef(intensity)

  useEffect(() => {
    intensityRef.current = intensity
  }, [intensity])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width, height, frame
    let rockets = []
    let sparks = []
    let last = performance.now()
    let wait = 0

    const resize = () => {
      const ratio = window.devicePixelRatio || 1
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    }

    const launch = (x, targetY) => {
      rockets.push({
        x: x ?? width * (0.1 + Math.random() * 0.8),
        y: height,
        targetY: targetY ?? height * (0.1 + Math.random() * 0.35),
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      })
    }

    const burst = ({ x, y, color }) => {
      const count = 70
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count
        const speed = 1 + Math.random() * 3.5
        sparks.push({
          x, y, color,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
        })
      }
    }

    const draw = (now) => {
      // step is 1 at 60fps, so speed is the same on every screen
      const step = Math.min((now - last) / 16.7, 3)
      last = now

      // fade the previous frame to leave trails
      ctx.globalCompositeOperation = 'destination-out'
      ctx.fillStyle = `rgba(0, 0, 0, ${Math.min(0.18 * step, 1)})`
      ctx.fillRect(0, 0, width, height)
      ctx.globalCompositeOperation = 'lighter'

      wait -= step
      if (wait <= 0) {
        launch()
        wait = (25 + Math.random() * 35) / intensityRef.current
      }

      rockets = rockets.filter((r) => {
        r.y -= 9 * step
        ctx.fillStyle = r.color
        ctx.fillRect(r.x - 1.5, r.y, 3, 12)
        if (r.y > r.targetY) return true
        burst(r)
        return false
      })

      sparks = sparks.filter((s) => {
        s.x += s.vx * step
        s.y += s.vy * step
        s.vx *= 0.98 ** step
        s.vy = s.vy * 0.98 ** step + 0.04 * step
        s.life -= 0.013 * step
        if (s.life <= 0) return false
        ctx.globalAlpha = s.life
        ctx.fillStyle = s.color
        ctx.beginPath()
        ctx.arc(s.x, s.y, 2, 0, Math.PI * 2)
        ctx.fill()
        ctx.globalAlpha = 1
        return true
      })

      frame = requestAnimationFrame(draw)
    }

    const onTap = (e) => launch(e.clientX, e.clientY)

    resize()
    window.addEventListener('resize', resize)
    if (!calm) {
      window.addEventListener('pointerdown', onTap)
      launch(width * 0.25)
      launch(width * 0.75)
      frame = requestAnimationFrame(draw)
    }

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointerdown', onTap)
    }
  }, [])

  return <canvas ref={canvasRef} className="fireworks" aria-hidden="true" />
}
