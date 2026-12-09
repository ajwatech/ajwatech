import { useEffect, useRef } from 'react'

/**
 * Small floating particles that quietly link when they drift close to each other.
 * Canvas keeps it light: O(n²) over a capped particle count, paused when offscreen.
 */
export default function HeroNodes() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let dpr = 1
    let linkDist = 120
    let particles = []
    let raf = 0
    let running = false
    let onScreen = true

    const randomParticle = () => {
      const accent = Math.random() < 0.24
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.17,
        vy: (Math.random() - 0.5) * 0.17,
        r: accent ? 1.05 + Math.random() * 0.9 : 0.7 + Math.random() * 0.85,
        accent,
      }
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      const maxD2 = linkDist * linkDist

      for (let i = 0; i < particles.length; i += 1) {
        const a = particles[i]
        for (let j = i + 1; j < particles.length; j += 1) {
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d2 = dx * dx + dy * dy
          if (d2 > maxD2) continue
          const alpha = 1 - Math.sqrt(d2) / linkDist
          ctx.strokeStyle = a.accent || b.accent
            ? `rgba(15, 154, 126, ${alpha * 0.36})`
            : `rgba(10, 16, 32, ${alpha * 0.22})`
          ctx.lineWidth = 0.75
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }
      }

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i]
        if (p.accent) {
          ctx.fillStyle = 'rgba(15, 154, 126, 0.16)'
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r * 3.5, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.fillStyle = p.accent ? 'rgba(15, 154, 126, 0.94)' : 'rgba(10, 16, 32, 0.46)'
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const step = () => {
      if (!running) return
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        if (p.x < -10) p.x = width + 10
        else if (p.x > width + 10) p.x = -10
        if (p.y < -10) p.y = height + 10
        else if (p.y > height + 10) p.y = -10
      }
      draw()
      raf = requestAnimationFrame(step)
    }

    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    const start = () => {
      if (reduceMotion || running || !onScreen || document.hidden) return
      running = true
      raf = requestAnimationFrame(step)
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      width = rect.width
      height = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      linkDist = Math.min(160, Math.max(105, width * 0.125))
      const target = (width * height) / 13000
      const count = Math.round(Math.min(104, Math.max(32, target)))

      // Evenly scattered placement (rejection sampling) so no side is left empty.
      const minDist = Math.sqrt((width * height) / count) * 0.62
      particles = []
      let guard = 0
      while (particles.length < count && guard < count * 60) {
        const candidate = randomParticle()
        guard += 1
        let clear = true
        for (let i = 0; i < particles.length; i += 1) {
          const dx = candidate.x - particles[i].x
          const dy = candidate.y - particles[i].y
          if (dx * dx + dy * dy < minDist * minDist) { clear = false; break }
        }
        if (clear) particles.push(candidate)
      }
      while (particles.length < count) particles.push(randomParticle())

      stop()
      draw()
      start()
    }

    const observer = new ResizeObserver(resize)
    observer.observe(canvas)

    const intersection = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting
        if (onScreen) start()
        else stop()
      },
      { threshold: 0 },
    )
    intersection.observe(canvas)

    const onVisibility = () => {
      if (document.hidden) stop()
      else start()
    }
    document.addEventListener('visibilitychange', onVisibility)

    resize()

    return () => {
      stop()
      observer.disconnect()
      intersection.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <div className="hero-nodes" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  )
}
