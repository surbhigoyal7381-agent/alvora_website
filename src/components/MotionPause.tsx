'use client'

import { useState } from 'react'

/** Pause button for the moving logo row, so people on touch screens can stop it (WCAG 2.2.2). */
export function MotionPause() {
  const [paused, setPaused] = useState(false)
  return (
    <button
      type="button"
      className="mpause"
      aria-pressed={paused}
      onClick={(e) => {
        const next = !paused
        setPaused(next)
        e.currentTarget.closest('.clients')?.classList.toggle('paused', next)
      }}
    >
      {paused ? 'Play logos' : 'Pause logos'}
    </button>
  )
}
