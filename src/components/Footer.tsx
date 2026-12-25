import Link from 'next/link'
import { Logo } from './Header'
import { SocialIcon, Icon } from './Icon'
import { SITE, contactHref, waLink } from '@/lib/site'

const COLS = [
  { h: 'Product', l: [['/product#performance', 'Performance'], ['/product#compensation', 'Compensation'], ['/product#attendance', 'Attendance'], ['/product#payroll', 'Payroll'], ['/pricing', 'Pricing']] },
  { h: 'Resources', l: [['/blog', 'Blog'], ['/certification', 'Free certification'], ['/security', 'Security'], ['/#faq', 'FAQ']] },
  { h: 'Company', l: [['/about', 'About'], ['/contact', 'Contact'], ['/about#careers', 'Careers']] },
  { h: 'Legal', l: [['/privacy', 'Privacy notice'], ['/terms', 'Terms of use'], ['/privacy#cookies', 'Cookies']] },
]

export function Footer() {
  return (
    <footer className="band">
      <div className="wrap">
        <div className="fg">
          <div>
            <Link className="logo" href="/" style={{ color: '#fff', fontSize: 26 }}>
              <Logo white />
            </Link>
            <p style={{ marginTop: 12, maxWidth: '34ch' }}>The talent and performance platform for growing Indian companies. A product of <a href={SITE.parentHome} target="_blank" rel="noopener" className="flink">AllAboutHR<span className="sr-only"> (opens in a new tab)</span></a>.</p>
            <div className="fcontact">
              <span>Sales and WhatsApp: <b>{SITE.phoneDisplay}</b></span>
            </div>
            <div className="soc">
              {SITE.socials.map((s) => (
                <a key={s.name} className={`soc-${s.name.toLowerCase()}`} href={s.href} target="_blank" rel="noopener" aria-label={`${s.name === 'Website' ? 'AllAboutHR website' : `AllAboutHR on ${s.name}`} (opens in a new tab)`}>
                  <SocialIcon name={s.name} />
                </a>
              ))}
            </div>
          </div>
          {COLS.map((c) => (
            <div key={c.h}>
              <h2>{c.h}</h2>
              <ul>{c.l.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="legal">
          <span>© {new Date().getFullYear()} <a href={SITE.parentHome} target="_blank" rel="noopener" className="flink">{SITE.legalName}<span className="sr-only"> (opens in a new tab)</span></a>. Alvora is a product of <a href={SITE.parentHome} target="_blank" rel="noopener" className="flink">{SITE.legalName}<span className="sr-only"> (opens in a new tab)</span></a>.</span>
          <span><Link href={contactHref()}>Book a demo</Link> · <a href={waLink('Hi Alvora, I would like to know more.')} target="_blank" rel="noopener">WhatsApp</a></span>
        </div>
      </div>
    </footer>
  )
}

export function QuickContact() {
  const hello = waLink('Hi Alvora, I would like to know more about your HR and performance platform.')
  return (
    <>
      <a className="wafab" href={hello} target="_blank" rel="noopener" aria-label="Chat with Alvora on WhatsApp">
        <Icon name="wa" size={30} stroke={1.8} />
      </a>
      <nav className="mbar" aria-label="Quick contact">
        <a href={`tel:${SITE.phoneTel}`}><Icon name="phone" size={20} />Call</a>
        <a className="wa" href={hello} target="_blank" rel="noopener"><Icon name="wa" size={20} />WhatsApp</a>
        <Link className="demo2" href={contactHref()}><Icon name="cal" size={20} />Book demo</Link>
      </nav>
    </>
  )
}
