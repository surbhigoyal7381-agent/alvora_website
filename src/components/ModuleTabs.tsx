'use client'

import { useRef, useState } from 'react'

const TABS = [
  ['Included', 'Included in every plan'],
  ['Add-on', 'Add-ons'],
] as const

/** Two tabs over the module cards, with arrow buttons that slide the cards. The cards are rendered on the server and passed in. */
export function ModuleTabs({ included, addons }: { included: React.ReactNode; addons: React.ReactNode }) {
  const [tab, setTab] = useState(0)
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const panels = useRef<(HTMLDivElement | null)[]>([])
  const slide = (dir: 1 | -1) => {
    const row = panels.current[tab]?.querySelector<HTMLElement>('.scroller')
    const card = row?.firstElementChild as HTMLElement | null
    if (row) row.scrollBy({ left: dir * ((card?.offsetWidth ?? 320) + 16), behavior: 'smooth' })
  }
  const pick = (i: number) => { setTab(i); refs.current[i]?.focus() }
  return (
    <div className="mtabs">
      <div className="mtab-bar">
      <div role="tablist" aria-label="Modules" className="mtab-list">
        {TABS.map(([id, label], i) => (
          <button
            key={id}
            ref={(el) => { refs.current[i] = el }}
            role="tab"
            id={`mt-${i}`}
            aria-selected={tab === i}
            aria-controls={`mp-${i}`}
            tabIndex={tab === i ? 0 : -1}
            onClick={() => setTab(i)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); pick((i + 1) % TABS.length) }
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="arrows">
        <button type="button" aria-label="Previous modules" onClick={() => slide(-1)}><span aria-hidden="true">←</span></button>
        <button type="button" aria-label="Next modules" onClick={() => slide(1)}><span aria-hidden="true">→</span></button>
      </div>
      </div>
      <div role="tabpanel" id="mp-0" aria-labelledby="mt-0" hidden={tab !== 0} ref={(el) => { panels.current[0] = el }}>{included}</div>
      <div role="tabpanel" id="mp-1" aria-labelledby="mt-1" hidden={tab !== 1} ref={(el) => { panels.current[1] = el }}>{addons}</div>
    </div>
  )
}
