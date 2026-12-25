'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { PORTAL_FEATURES } from '@/lib/portal'
import { MODULES, NAV, contactHref } from '@/lib/site'

export function Logo({ white = false }: { white?: boolean }) {
  return (
    <>
      {white ? (
        <Image src="/brand/alvoraa-mark-white.png" alt="" width={64} height={38} style={{ height: 38, width: 'auto' }} />
      ) : (
        <>
          <Image className="c" src="/brand/alvoraa-mark.png" alt="" width={57} height={34} priority />
          <Image className="w" src="/brand/alvoraa-mark-white.png" alt="" width={57} height={34} priority />
        </>
      )}
      ALVORA
    </>
  )
}

const LOGIN_URL = 'https://alvoraa.co/alvoraa-login'

/** Solutions menu: points to the home page sections for industry, role and company size. */
function Solutions({ close }: { close: () => void }) {
  const groups: [string, [string, string][]][] = [
    ['By industry', [['Manufacturing', '/#industries'], ['Education', '/#industries'], ['Engineering', '/#industries'], ['Retail', '/#industries']]],
    ['By role', [['For the HR head', '/#roles'], ['For the founder or MD', '/#roles'], ['For the CFO', '/#roles']]],
    ['By company size', [['50 to 200 people', '/#sizes'], ['200 to 500 people', '/#sizes'], ['500 to 1,000 people', '/#sizes']]],
  ]
  return (
    <div className="dd">
      <Link href="/#industries" onClick={close}>Solutions</Link>
      <div className="drop three">
        {groups.map(([h, links]) => (
          <div key={h}>
            <p className="drop-h">{h}</p>
            {links.map(([label, href]) => <Link key={label} href={href} onClick={close}>{label}</Link>)}
          </div>
        ))}
      </div>
    </div>
  )
}

export function Header({ topics }: { topics: string[] }) {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  return (
    <header className={`nav${open ? ' open' : ''}`}>
      <div className="wrap">
        <Link className="logo" href="/" aria-label="Alvora home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <nav className="links" id="main-nav" aria-label="Main">
          {NAV.map((n) => {
            const link = (
              <Link key={n.href} href={n.href} aria-current={path === n.href || path.startsWith(n.href + '/') ? 'page' : undefined} onClick={() => setOpen(false)}>
                {n.label}
              </Link>
            )
            if (n.href === '/blog') {
              return (
                <div className="dd" key={n.href}>
                  {link}
                  <div className="drop one">
                    <p className="drop-h">Topics</p>
                    {topics.map((c) => (
                      <Link key={c} href={`/blog?topic=${encodeURIComponent(c)}`} onClick={() => setOpen(false)}>{c}</Link>
                    ))}
                    <Link className="drop-all" href="/blog" onClick={() => setOpen(false)}>All articles <span aria-hidden="true">→</span></Link>
                  </div>
                </div>
              )
            }
            if (n.href !== '/product') return link
            return (
              <div className="dd" key={n.href}>
                {link}
                <div className="drop three wide">
                  {(['Included', 'Add-on'] as const).map((plan) => (
                    <div key={plan}>
                      <p className="drop-h">{plan === 'Included' ? 'Included in every plan' : 'Add-ons'}</p>
                      {MODULES.filter((m) => m.plan === plan).map((m) => (
                        <Link key={m.slug} href={`/product#${m.slug}`} onClick={() => setOpen(false)}>{m.title}<small>{m.desc}</small></Link>
                      ))}
                    </div>
                  ))}
                  <div>
                    <p className="drop-h">See the screens</p>
                    {PORTAL_FEATURES.map((f) => (
                      <Link key={f.slug} href={`/product/${f.slug}`} onClick={() => setOpen(false)}>{f.title}<small>{f.short}</small></Link>
                    ))}
                  </div>
                </div>
              </div>
            )
          }).flatMap((el, i) => (NAV[i].href === '/product' ? [el, <Solutions key="solutions" close={() => setOpen(false)} />] : [el]))}
          <Link href="/contact" aria-current={path === '/contact' ? 'page' : undefined} onClick={() => setOpen(false)}>Contact</Link>
          <a className="mlogin" href={LOGIN_URL} rel="nofollow">Log in</a>
        </nav>
        <div className="navcta">
          <a className="navlogin" href={LOGIN_URL} rel="nofollow">Log in</a>
          <Link className="btn b1" href={contactHref()}>Book a demo</Link>
          <button className="menu" type="button" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen((o) => !o)}>
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
    </header>
  )
}
