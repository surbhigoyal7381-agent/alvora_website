'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Icon } from './Icon'
import { portalFeature } from '@/lib/portal'
import type { IconName } from '@/lib/site'

const STEPS: { k: IconName; t: string; h: string; p: string; l: string[]; r: [string, string][] }[] = [
  { k: 'flag', t: 'Goals', h: 'Goals that cascade from the business', p: 'Company goals break down into team and personal goals, each with a weight and a clear measure.', l: ['Cascade from company to plant to person', 'Weights add up to 100%, checked as you type', 'Mid-year changes kept with a reason'], r: [['Company: on-time dispatch', '95%'], ['Pune plant: dispatch errors', 'under 1%'], ['Ritika: weight on this goal', '30%']] },
  { k: 'doc', t: 'Evidence', h: 'Progress moves only when evidence is approved', p: 'Employees attach the proof as they go: a report, a log, a customer note. The manager approves it, and only then does the progress bar move.', l: ['Attach files, numbers or notes', 'Manager approves or asks for more', 'No more typing a percentage from memory'], r: [['Records added this quarter', '3'], ['Approved by manager', '2'], ['Progress from approved evidence', '82%']] },
  { k: 'star', t: 'Appraisal', h: 'Ratings written with the record open', p: 'When the cycle opens, the manager rates with every approved record on screen. The employee sees the same record.', l: ['Self-review and manager review side by side', 'Evidence shown against each goal', 'Comments required for top and bottom ratings'], r: [['Self-rating', '4.0'], ['Manager rating', '4.2'], ['Evidence records shown', '3']] },
  { k: 'scale', t: 'Calibration', h: 'Leaders even out strict and lenient managers', p: 'Department heads see the spread of ratings with the evidence count behind each one, and adjust with a recorded reason.', l: ['Spread by manager, team and location', 'Thin-evidence ratings flagged', 'Every change keeps who, when and why'], r: [['People in cycle', '42'], ['Ratings changed', '5'], ['Changes with reason', '5 of 5']] },
  { k: 'rupee', t: 'Compensation', h: 'Increments follow policy and budget', p: 'Set the budget and the increment range for each rating band. Alvora proposes, managers adjust within policy, finance approves.', l: ['Budget set before the cycle', 'Range per rating band', 'Out-of-policy changes need approval'], r: [['Increment budget', '₹38.4 lakh'], ['Proposed for rating 4.2', '+9%'], ['Within budget', 'Yes, ₹1.2 lakh left']] },
  { k: 'mail', t: 'Letters', h: 'Letters generated from the approved decision', p: 'Increment and promotion letters are produced from the approved numbers, in your format, with no copy-paste.', l: ['Your letter template and signature', 'Sent in bulk or one by one', 'Employees see it in their portal'], r: [['Letters ready', '42'], ['Sent', '40'], ['Viewed by employee', '36']] },
  { k: 'pay', t: 'Payroll', h: 'Approved changes posted to payroll', p: 'The new salary is posted to payroll from the effective month. Nobody re-types numbers between systems.', l: ['Effective date set once', 'Posted to the payroll module or exported', 'A full record from goal to salary'], r: [['Effective from', '1 October'], ['New monthly CTC', '₹74,120'], ['Posted to payroll', 'Yes']] },
]

// How long each step stays on screen while the loop plays by itself.
const STEP_MS = 3500

export function LoopExplorer() {
  const [i, setI] = useState(0)
  // Plays by itself until the visitor picks a step; after that their choice stays.
  const [auto, setAuto] = useState(true)
  // Paused while the pointer is over it or focus is inside it, and while it is off screen.
  const [hold, setHold] = useState(false)
  const [seen, setSeen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const s = STEPS[i]
  // Steps with a portal screen show it here, with a link to that step's own page.
  const feature = portalFeature(s.t.toLowerCase())

  useEffect(() => {
    const el = box.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!auto || hold || !seen) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = window.setInterval(() => setI((n) => (n + 1) % STEPS.length), STEP_MS)
    return () => window.clearInterval(t)
  }, [auto, hold, seen])

  const pick = (n: number, focus = false) => {
    const next = (n + STEPS.length) % STEPS.length
    setAuto(false)
    setI(next)
    if (focus) refs.current[next]?.focus()
  }
  const playing = auto && !hold && seen
  return (
    <div
      ref={box}
      className={`loopx${playing ? ' playing' : ''}`}
      style={{ '--step-ms': `${STEP_MS}ms` } as React.CSSProperties}
      onPointerEnter={() => setHold(true)}
      onPointerLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHold(false) }}
    >
      <div className="route" role="tablist" aria-label="Steps of the closed loop">
        {STEPS.map((st, j) => (
          <button
            key={st.t}
            ref={(el) => { refs.current[j] = el }}
            role="tab"
            id={`tab${j}`}
            aria-selected={j === i}
            aria-controls="loop-panel"
            tabIndex={j === i ? 0 : -1}
            onClick={() => pick(j)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); pick(i + 1, true) }
              if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); pick(i - 1, true) }
            }}
          >
            <span className="n"><Icon name={st.k} />{j === i && playing && <i className="tick" key={i} aria-hidden="true" />}</span>
            {st.t}
          </button>
        ))}
      </div>
      <div className="panel" key={i} id="loop-panel" role="tabpanel" aria-labelledby={`tab${i}`}>
        <div>
          <h3>{s.h}</h3>
          <p>{s.p}</p>
          <ul>{s.l.map((x) => <li key={x}>{x}</li>)}</ul>
          {feature && <Link className="mlink" href={`/product/${feature.slug}`}>Open the {feature.title.toLowerCase()} screen <span aria-hidden="true">→</span></Link>}
        </div>
        {feature ? (
          <Link className={`loop-shot${feature.shots[0].image.height > feature.shots[0].image.width ? ' tall' : ''}`} href={`/product/${feature.slug}`} tabIndex={-1} aria-hidden="true">
            <Image src={feature.shots[0].image.src} alt="" width={feature.shots[0].image.width} height={feature.shots[0].image.height} sizes="(max-width: 980px) 100vw, 560px" />
          </Link>
        ) : (
          <div className="shot">
            <b>{s.t}: Ritika&apos;s record</b>
            {s.r.map(([a, b]) => <div className="row" key={a}><span>{a}</span><span>{b}</span></div>)}
            <p className="gone">Sample figures.</p>
          </div>
        )}
      </div>
    </div>
  )
}
