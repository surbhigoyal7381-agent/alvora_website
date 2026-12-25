'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ADDONS, CUSTOM_RULE_PRICE, PLANS, contactHref, inr } from '@/lib/site'

/** compact: the homepage version. Headcount and price only; add-ons and custom rules live on /pricing. */
export function PricingCalculator({ compact = false }: { compact?: boolean }) {
  const [n, setN] = useState(120)
  const [on, setOn] = useState<Record<string, boolean>>(() => Object.fromEntries(ADDONS.map((a) => [a.id, a.on])))
  const [cust, setCust] = useState(false)
  const [custN, setCustN] = useState(3)

  const plan = PLANS.find((p) => n >= p.from && n <= p.to)
  const chosen = compact ? [] : ADDONS.filter((a) => on[a.id])
  const rows = (plan ? [[`${plan.name} platform, up to ${plan.to.toLocaleString('en-IN')} people`, plan.fee] as const, ...chosen.map((a) => [`${a.name} × ${n.toLocaleString('en-IN')}`, a.pepm * n] as const)] : [])
  const total = rows.reduce((s, r) => s + r[1], 0)
  const custCount = Math.min(50, Math.max(1, custN || 1))
  const quoteMsg = `Quote for ${n} employees. ${plan ? `${plan.name} plan` : 'Over 1,000 employees'}. Add-ons: ${chosen.map((a) => a.name).join(', ') || 'none'}${cust ? `; custom rules: ${custCount}` : ''}.${plan ? ` Estimate shown: ${inr(total)} per month.` : ''}`

  return (
    <div className={compact ? 'pr compact' : 'pr'}>
      <div className="calc">
        <label htmlFor="hcn">How many employees do you have?</label>
        <div className="hc">
          <input type="range" min={5} max={1000} step={5} value={Math.min(1000, Math.max(5, n))} aria-label="Employees" onChange={(e) => setN(+e.target.value)} />
          <input type="number" id="hcn" min={1} max={5000} value={n} onChange={(e) => setN(Math.max(1, Math.round(+e.target.value || 1)))} />
        </div>
        {compact ? (
          <p className="lbl-sub" style={{ color: 'var(--mute)', fontSize: 15 }}>Add-ons from {inr(Math.min(...ADDONS.map((a) => a.pepm)))} per employee. Custom rules {inr(CUSTOM_RULE_PRICE)} each, one-time.</p>
        ) : (<>
        <p className="lbl">Add-on modules <span style={{ fontWeight: 400, color: 'var(--mute)' }}>(per employee per month)</span></p>
        <div className="adds">
          {ADDONS.map((a) => (
            <label className="add" htmlFor={`a-${a.id}`} key={a.id}>
              <input type="checkbox" id={`a-${a.id}`} checked={!!on[a.id]} onChange={(e) => setOn({ ...on, [a.id]: e.target.checked })} />
              <span>{a.name}<small>{a.note}</small></span>
              <span>{inr(a.pepm)}</span>
            </label>
          ))}
        </div>
        <div className="cust">
          <p className="lbl">Made for your company</p>
          <p className="lbl-sub">Your own attendance rules, approval flows, letters or reports, built and tested for your company. Charged once, not every month.</p>
          <label className="add" htmlFor="a-cust">
            <input type="checkbox" id="a-cust" checked={cust} onChange={(e) => setCust(e.target.checked)} />
            <span>Custom rules and workflows<small>For example: plant-specific attendance and late-mark rules, multi-level approvals, a custom MIS report</small></span>
            <span>{inr(CUSTOM_RULE_PRICE)}<small>one-time, each</small></span>
          </label>
          {cust && (
            <div className="qty" style={{ display: 'flex' }}>
              <label htmlFor="a-cust-n">How many rules or workflows?</label>
              <input type="number" id="a-cust-n" min={1} max={50} value={custN} onChange={(e) => setCustN(Math.round(+e.target.value))} />
            </div>
          )}
        </div>
        </>)}
      </div>
      <div className="res" aria-live="polite">
        {plan ? (
          <>
            <p className="plan">{plan.name} plan · {plan.from}–{plan.to.toLocaleString('en-IN')} employees</p>
            <p className="total">{inr(total)}</p>
            <p className="per2">per month · about {inr(total / n)} per employee</p>
            {!compact && <div className="rows">{rows.map(([a, b]) => <div className="row" key={a}><span>{a}</span><span>{inr(b)}</span></div>)}</div>}
          </>
        ) : (
          <>
            <p className="plan">Enterprise Custom · over 1,000 employees</p>
            <p className="total">Custom quote</p>
            <p className="per2">Volume pricing from ₹40 per employee per month on the platform.</p>
            {!compact && <div className="rows" />}
          </>
        )}
        {cust && (
          <div className="once show">
            <div className="row"><span>One-time setup: {custCount} custom {custCount > 1 ? 'rules or workflows' : 'rule or workflow'}</span><span>{inr(custCount * CUSTOM_RULE_PRICE)}</span></div>
            <small>Paid once, not part of the monthly total. Complex rules are quoted after a short call.</small>
          </div>
        )}
        {compact
          ? <Link className="btn bt" href="/pricing" style={{ width: '100%', marginTop: 22 }}>See full pricing and add-ons</Link>
          : <Link className="btn bt" href={contactHref('Pricing quote', quoteMsg)} style={{ width: '100%' }}>Get a quote for this plan</Link>}
        {!compact && <div className="ladder">
          {PLANS.map((p) => <span key={p.name} className={p === plan ? 'on' : ''}>{p.name} · {p.from}–{p.to}</span>)}
          <span className={plan ? '' : 'on'}>Custom · 1,001+</span>
        </div>}
        <p className="note">Prices in ₹ per month, before GST.</p>
      </div>
    </div>
  )
}
