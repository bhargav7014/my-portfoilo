"use client"

import { useEffect, useRef } from "react"
import styles from "../app/page.module.css"

const FLARE_STARS = [
  { x: 0.14, y: 0.22, size: 2.2, color: "147, 197, 253", phase: 0.3 },
  { x: 0.32, y: 0.74, size: 1.9, color: "244, 231, 202", phase: 1.4 },
  { x: 0.56, y: 0.16, size: 2.0, color: "255, 255, 255", phase: 2.6 },
  { x: 0.88, y: 0.22, size: 2.3, color: "92, 184, 150", phase: 3.8 },
  { x: 0.82, y: 0.78, size: 2.1, color: "147, 197, 253", phase: 4.9 },
  { x: 0.18, y: 0.86, size: 1.8, color: "244, 231, 202", phase: 5.5 },
]

export default function GalaxyCanvas() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    let raf = 0
    let t = 0
    let mx = 0
    let my = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const onMove = (e) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 28
      my = (e.clientY / window.innerHeight - 0.5) * 20
    }

    const drawFrame = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      ctx.clearRect(0, 0, w, h)

      const cx = w * 0.72 + mx * 0.65
      const cy = h * 0.44 + my * 0.65
      const bhRadius = Math.min(w, h) * 0.11

      // 1. Rich Nebula Clouds (no dust specks)
      const nebulae = [
        { x: cx - bhRadius * 1.4, y: cy - bhRadius * 0.6, r: Math.max(w, h) * 0.48, color: "rgba(59, 130, 246, 0.14)" },
        { x: cx + bhRadius * 0.8, y: cy + bhRadius * 0.9, r: Math.max(w, h) * 0.42, color: "rgba(139, 92, 246, 0.11)" },
        { x: w * 0.22 + mx * 0.35, y: h * 0.68 + my * 0.35, r: Math.max(w, h) * 0.44, color: "rgba(92, 184, 150, 0.08)" },
      ]

      nebulae.forEach((n) => {
        const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r)
        g.addColorStop(0, n.color)
        g.addColorStop(0.55, n.color.replace(/[\d.]+\)$/, "0.03)"))
        g.addColorStop(1, "rgba(0, 0, 0, 0)")
        ctx.fillStyle = g
        ctx.fillRect(0, 0, w, h)
      })

      // 2. Gravitational Lensing Halo behind Black Hole
      const halo = ctx.createRadialGradient(cx, cy, bhRadius * 0.9, cx, cy, bhRadius * 3.4)
      halo.addColorStop(0, "rgba(217, 174, 89, 0.34)")
      halo.addColorStop(0.32, "rgba(96, 165, 250, 0.18)")
      halo.addColorStop(0.65, "rgba(139, 92, 246, 0.07)")
      halo.addColorStop(1, "rgba(0, 0, 0, 0)")
      ctx.fillStyle = halo
      ctx.beginPath()
      ctx.arc(cx, cy, bhRadius * 3.4, 0, Math.PI * 2)
      ctx.fill()

      // 3. Back half of Tilted Accretion Disk
      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(-0.28)

      const diskColors = [
        { rx: bhRadius * 2.5, ry: bhRadius * 0.68, width: 10, color: "rgba(96, 165, 250, 0.22)" },
        { rx: bhRadius * 2.05, ry: bhRadius * 0.54, width: 7, color: "rgba(217, 174, 89, 0.38)" },
        { rx: bhRadius * 1.62, ry: bhRadius * 0.42, width: 4, color: "rgba(244, 231, 202, 0.55)" },
      ]

      diskColors.forEach((ring) => {
        ctx.beginPath()
        ctx.ellipse(0, 0, ring.rx, ring.ry, 0, Math.PI, Math.PI * 2)
        ctx.strokeStyle = ring.color
        ctx.lineWidth = ring.width
        ctx.stroke()
      })
      ctx.restore()

      // 4. Black Hole Event Horizon + Photon Ring
      ctx.beginPath()
      ctx.arc(cx, cy, bhRadius, 0, Math.PI * 2)
      ctx.fillStyle = "#000000"
      ctx.fill()

      ctx.beginPath()
      ctx.arc(cx, cy, bhRadius + 1.5, 0, Math.PI * 2)
      ctx.strokeStyle = "rgba(244, 231, 202, 0.72)"
      ctx.lineWidth = 2
      ctx.stroke()

      ctx.beginPath()
      ctx.arc(cx, cy, bhRadius + 6, 0, Math.PI * 2)
      ctx.strokeStyle = "rgba(96, 165, 250, 0.28)"
      ctx.lineWidth = 3
      ctx.stroke()

      // 5. Front half of Accretion Disk + Orbiting Plasma Arcs
      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(-0.28)

      diskColors.forEach((ring) => {
        ctx.beginPath()
        ctx.ellipse(0, 0, ring.rx, ring.ry, 0, 0, Math.PI)
        ctx.strokeStyle = ring.color
        ctx.lineWidth = ring.width
        ctx.stroke()
      })

      const arcStart = (t * 0.014) % (Math.PI * 2)
      ctx.beginPath()
      ctx.ellipse(0, 0, bhRadius * 1.9, bhRadius * 0.5, 0, arcStart, arcStart + 1.1)
      ctx.strokeStyle = "rgba(255, 248, 225, 0.75)"
      ctx.lineWidth = 2.5
      ctx.stroke()
      ctx.restore()

      // 6. Intentional Soft Star Flares (few, glowing, not dust)
      FLARE_STARS.forEach((star) => {
        const sx = star.x * w + mx * 0.4
        const sy = star.y * h + my * 0.4
        const pulse = 0.45 + 0.45 * Math.sin(t * 0.02 + star.phase)
        const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, star.size * 7)
        glow.addColorStop(0, `rgba(${star.color}, ${(0.85 * pulse).toFixed(2)})`)
        glow.addColorStop(0.3, `rgba(${star.color}, ${(0.22 * pulse).toFixed(2)})`)
        glow.addColorStop(1, "rgba(0, 0, 0, 0)")
        ctx.fillStyle = glow
        ctx.beginPath()
        ctx.arc(sx, sy, star.size * 7, 0, Math.PI * 2)
        ctx.fill()
      })
    }

    const loop = () => {
      if (document.visibilityState !== "hidden") {
        t += 1
        drawFrame()
      }
      raf = requestAnimationFrame(loop)
    }

    resize()
    drawFrame()
    window.addEventListener("resize", resize, { passive: true })
    window.addEventListener("pointermove", onMove, { passive: true })

    if (!reducedMotion) {
      raf = requestAnimationFrame(loop)
    }

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", resize)
      window.removeEventListener("pointermove", onMove)
    }
  }, [])

  return <canvas ref={ref} className={styles.galaxyCanvas} aria-hidden="true" />
}
