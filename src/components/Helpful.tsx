'use client'

import { useState } from 'react'

/** "Was this article helpful?" It only thanks the reader: the answer is not saved or sent anywhere yet. */
export function Helpful() {
  const [done, setDone] = useState(false)
  return (
    <div className="helpful">
      {/* The status line is always on the page, so screen readers announce the thank-you when it appears. */}
      <span role="status" className="helpful-msg">{done ? 'Thanks for telling us.' : ''}</span>
      {!done && (
        <>
          <span>Was this article helpful?</span>
          <button type="button" onClick={() => setDone(true)}>Yes</button>
          <button type="button" onClick={() => setDone(true)}>No</button>
        </>
      )}
    </div>
  )
}
