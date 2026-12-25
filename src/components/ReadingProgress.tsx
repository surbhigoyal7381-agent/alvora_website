'use client'

import { useEffect, useRef } from 'react'

/** Thin bar along the top of a blog post that fills as you read. Decorative: hidden from screen readers. */
export function ReadingProgress({ target }: { target: string }) {
  const bar = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = document.querySelector<HTMLElement>(target)
    if (!el || !bar.current) return
    let frame = 0
    const update = () => {
      frame = 0
      const r = el.getBoundingClientRect()
      const done = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)))
      if (bar.current) bar.current.style.transform = `scaleX(${done})`
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(frame) }
  }, [target])
  return <div className="read-bar" ref={bar} aria-hidden="true" />
}
