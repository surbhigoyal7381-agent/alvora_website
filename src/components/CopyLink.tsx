'use client'

import { useState } from 'react'
import { Icon } from './Icon'

export function CopyLink({ url }: { url: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      aria-label={copied ? 'Link copied' : 'Copy link'}
      title={copied ? 'Link copied' : 'Copy link'}
      onClick={() => navigator.clipboard.writeText(url).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000) }, () => {})}
    >
      <Icon name={copied ? 'check' : 'link'} size={20} stroke={1.8} />
    </button>
  )
}
