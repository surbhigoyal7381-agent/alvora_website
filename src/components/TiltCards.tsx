'use client'

import { useEffect } from 'react'

// Cards lean towards the mouse pointer in 3D, with a light shine (see .tilt rules in globals.css).
// One listener for the whole page. Off on touch screens and for people who turn off motion.
const CARDS = '.mod, .pc, .pain, .cert-steps li, .trust-list details, .pcard, .sc, .board, .panel, .box'

export function TiltCards() {
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let active: HTMLElement | null = null
    let frame = 0
    const reset = (el: HTMLElement) => { el.style.removeProperty('--rx'); el.style.removeProperty('--ry'); el.classList.remove('tilting') }
    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.(CARDS) as HTMLElement | null
      if (active && active !== el) reset(active)
      active = el
      if (!el) return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        const x = (e.clientX - r.left) / r.width
        const y = (e.clientY - r.top) / r.height
        el.classList.add('tilting')
        el.style.setProperty('--rx', `${((0.5 - y) * 8).toFixed(2)}deg`)
        el.style.setProperty('--ry', `${((x - 0.5) * 10).toFixed(2)}deg`)
        el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`)
        el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`)
      })
    }
    const onLeave = () => { if (active) reset(active); active = null }
    document.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    return () => { document.removeEventListener('pointermove', onMove); document.removeEventListener('pointerleave', onLeave); cancelAnimationFrame(frame) }
  }, [])
  return null
}
