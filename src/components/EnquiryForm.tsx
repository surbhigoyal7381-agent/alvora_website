'use client'

import { startTransition, useActionState, useState } from 'react'
import { submitEnquiry, type EnquiryState } from '@/app/actions'
import { INTERESTS, LEARNER_ROLES, SITE, type Interest } from '@/lib/site'
import { Icon } from './Icon'

const SIZES = ['Under 50', '50–100', '101–250', '251–500', '501–1,000', 'Over 1,000']

export function EnquiryForm({ interest, message = '', page = '', certification = false }: { interest?: Interest; message?: string; page?: string; certification?: boolean }) {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(submitEnquiry, { ok: false })
  const [editing, setEditing] = useState(false)
  const done = state.ok && !editing

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        const fd = new FormData(e.currentTarget)
        setEditing(false)
        startTransition(() => action(fd))
      }}
    >
      <div style={{ display: done ? 'none' : 'grid', gap: 14 }}>
        <div className="f2">
          <label>Full name<input name="name" autoComplete="name" required maxLength={80} /></label>
          <label>Mobile (WhatsApp)<input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile" required /></label>
        </div>
        <div className="f2">
          <label>{certification ? 'Company or college' : 'Company'}<input name="company" autoComplete="organization" required maxLength={120} /></label>
          {certification
            ? <label>You are<select name="role" defaultValue="HR professional">{LEARNER_ROLES.map((r) => <option key={r}>{r}</option>)}</select></label>
            : <label>Number of employees<select name="size" defaultValue="101–250">{SIZES.map((s) => <option key={s}>{s}</option>)}</select></label>}
        </div>
        <details className="more-details" open={!!interest || !!message}>
        <summary>Add more details (optional)</summary>
        <div className="f2">
          <label>Work email<input name="email" type="email" autoComplete="email" maxLength={120} /></label>
          <label>City<input name="city" autoComplete="address-level2" maxLength={60} /></label>
        </div>
        {certification ? <input type="hidden" name="interests" value="Free certification" /> : <fieldset className="ints">
          <legend>Interested in</legend>
          <div>
            {INTERESTS.map((x, i) => (
              <label className="pill" htmlFor={`int${i}`} key={x}>
                <input type="checkbox" id={`int${i}`} name="interests" value={x} defaultChecked={x === interest} />{x}
              </label>
            ))}
          </div>
        </fieldset>}
        <label>Message<textarea name="message" rows={3} maxLength={600} defaultValue={message} /></label>
        </details>
        {/* Honeypot for bots: hidden from people and screen readers. */}
        {/* Spam trap. Fully hidden (not just off screen), so browser autofill skips it. */}
        <div hidden aria-hidden="true"><input type="text" name="alv_trap" tabIndex={-1} autoComplete="off" /></div>
        <input type="hidden" name="page" value={page} />
        <label className="consent"><input type="checkbox" name="consent" /><span>{certification ? 'I agree that AllAboutHR may contact me on WhatsApp, phone or email about the free certification' : 'I agree that Alvora may contact me on WhatsApp, phone or email about this enquiry'}, as described in the <a href="/privacy" style={{ color: '#923685' }}>privacy notice</a>.</span></label>
        <p className="err" role="alert">{!state.ok ? state.error : ''}</p>
        <button className="btn wa" type="submit" disabled={pending}>
          <Icon name="wa" size={20} />
          {pending ? 'Preparing…' : certification ? 'Register on WhatsApp' : 'Send enquiry on WhatsApp'}
        </button>
        <p className="fine">{certification ? "Your registration goes to the AllAboutHR team" : "Your enquiry goes to our sales team"} on WhatsApp at {SITE.phoneDisplay}.</p>
      </div>
      {state.ok && !editing && (
        <div className="done" style={{ display: 'block' }} aria-live="polite">
          <h3>{state.delivered === 'sent' ? 'Thank you. Your enquiry has reached our team' : 'Your enquiry is ready to send'}</h3>
          <p style={{ color: '#5b4a58' }}>
            {state.delivered === 'sent'
              ? 'We will reply on WhatsApp within one working day. You can also send it yourself to start the chat now.'
              : `Tap the green button. WhatsApp opens with this message filled in for ${SITE.phoneDisplay}. Press send there.`}
          </p>
          <pre>{state.text}</pre>
          <div className="ctas">
            <a className="btn wa" href={state.link} target="_blank" rel="noopener">Open WhatsApp and send</a>
            <button className="linkbtn" type="button" onClick={() => setEditing(true)}>Edit details</button>
          </div>
        </div>
      )}
    </form>
  )
}
