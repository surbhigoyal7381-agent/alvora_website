import Link from 'next/link'
import { Icon } from './Icon'
import { MotionPause } from './MotionPause'
import { Picture } from './Picture'
import { PostCardView } from './Blog'
import { PortalShot } from './Portal'
import { CLIENT_LOGOS, IMAGES, INDUSTRY_IMAGES, MODULE_IMAGES } from '@/lib/images'
import { PORTAL_SHOTS } from '@/lib/portal'
import { livePosts, toCard } from '@/lib/posts'
import { FAQS, MODULES, ROADMAP, SITE, contactHref, waLink, type IconName, type Interest } from '@/lib/site'

export function JsonLd({ data }: { data: object }) {
  // JSON.stringify output is safe inside a script once '<' is escaped.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}

export function PageHead({ title, lede, crumb, children }: { title: string; lede?: string; crumb?: [string, string?][]; children?: React.ReactNode }) {
  return (
    <section className="band phead">
      <div className="wrap">
        {crumb && (
          <nav className="crumb" aria-label="Breadcrumb">
            {crumb.map(([label, href], i) => (
              <span key={label} style={{ display: 'contents' }}>
                {i > 0 && <span aria-hidden="true">›</span>}
                {href ? <Link href={href}>{label}</Link> : <span>{label}</span>}
              </span>
            ))}
          </nav>
        )}
        <h1>{title}</h1>
        {lede && <p className="lede">{lede}</p>}
        {children}
      </div>
    </section>
  )
}

export function Ctas({ children }: { children: React.ReactNode }) {
  return <div className="ctas sec-cta">{children}</div>
}
export const DemoBtn = ({ label = 'Book a demo', interest, msg, alt }: { label?: string; interest?: Interest; msg?: string; alt?: boolean }) => (
  <Link className={`btn ${alt ? 'b2' : 'b1'}`} href={contactHref(interest, msg)} style={alt ? { color: 'var(--ph)' } : undefined}>{label}</Link>
)
export const WaBtn = ({ label = 'Ask on WhatsApp', text }: { label?: string; text: string }) => (
  <a className="btn b2 waout" href={waLink(text)} target="_blank" rel="noopener"><Icon name="wa" size={18} />{label}</a>
)

/** Hero picture: the Alvora employee portal home screen (test data), with three floating cards. */
export function EvidenceCard() {
  return (
    <div className="stage">
      <PortalShot image={PORTAL_SHOTS.home} preload sizes="(max-width: 980px) 100vw, 1040px" />
      <div className="floats" aria-hidden="true">
        <span className="fl f1"><i style={{ background: '#137a4a' }}><Icon name="check" size={16} stroke={2.6} /></i><b>Leave approved<small>Ritika K. · 3 days</small></b></span>
        <span className="fl f2"><i style={{ background: '#0073a0' }}><Icon name="star" size={16} /></i><b>Rating 4.2<small>Backed by 3 approved records</small></b></span>
        <span className="fl f3"><i style={{ background: '#923685' }}><Icon name="rupee" size={16} /></i><b>Increment +9%<small>Within budget</small></b></span>
      </div>
      <p className="sample">The Alvora employee portal, shown with test data.</p>
    </div>
  )
}

export function ModulesGrid({ detailed = false, only }: { detailed?: boolean; only?: 'Included' | 'Add-on' }) {
  return (
    <div className={only ? 'mods scroller' : 'mods'}>
      {MODULES.filter((m) => !only || m.plan === only).map((m) => (
        <div className={`mod${m.plan === 'Add-on' ? ' addon' : ''}`} key={m.slug} id={detailed ? m.slug : undefined}>
          {MODULE_IMAGES[m.slug] && <Picture image={MODULE_IMAGES[m.slug]} className="mod-pic" sizes="(max-width: 600px) 100vw, 360px" />}
          {detailed ? <h2>{m.title}</h2> : <h3>{m.title}</h3>}
          <p>{m.desc}</p>
          {detailed && <ul>{m.points.map((p) => <li key={p}>{p}</li>)}</ul>}
          <span className="st2">{m.plan === 'Add-on' ? 'Add-on' : 'Included in every plan'}</span>
          <Link className="mlink" href={contactHref(m.interest)}>{m.cta} <span aria-hidden="true">→</span></Link>
          {!detailed && <Link className="mgo" href={`/product#${m.slug}`} aria-label={`${m.title}: read more on the product page`}><span aria-hidden="true">↗</span></Link>}
        </div>
      ))}
    </div>
  )
}

export function Roadmap() {
  return (
    <div className="road">
      <b style={{ color: 'var(--ink)' }}>On our roadmap, not yet available:</b>
      {ROADMAP.map((r) => <span key={r}>{r}</span>)}
    </div>
  )
}

export function Faq({ items = FAQS }: { items?: [string, string][] }) {
  return (
    <div>
      {items.map(([q, a], i) => (
        <details key={q} open={i === 0}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  )
}

export const faqLd = (items: [string, string][] = FAQS) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
})

export const breadcrumbLd = (items: [string, string?][]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, ...(path !== undefined ? { item: SITE.url + path } : {}) })),
})

const PEOPLE: [string, number, boolean?][][] = [
  [['Vikram S.', 1]],
  [['Neha P.', 2], ['Imran K.', 2], ['Sunil D.', 1]],
  [['Asha R.', 3], ['Deepak T.', 2], ['Farah N.', 4], ['Rohan B.', 3], ['Kavya J.', 2]],
  [['Ritika K.', 3], ['Manoj V.', 4], ['Pooja L.', 5], ['Arjun M.', 3]],
  [['Sanjay G.', 1, true], ['Meera C.', 5]],
]
export function CalibrationBoard() {
  return (
    <div className="board" aria-label="Example calibration board">
      <div className="bh"><b>Operations, FY 2026–27</b><span>15 people shown</span></div>
      <div className="cols">
        {PEOPLE.map((c, i) => (
          <div className="col" key={i}>
            {c.map(([n, e, f]) => <span key={n} className={`pp${f ? ' flag' : ''}`} title={f ? 'Thin evidence: check before approving' : undefined}>{n}<i>{e}</i></span>)}
          </div>
        ))}
      </div>
      <div className="cl"><span>1 · Below</span><span>2</span><span>3 · Meets</span><span>4</span><span>5 · Exceeds</span></div>
      <p className="sample">Sample people. The number on each card is the count of approved evidence records.</p>
    </div>
  )
}

export function Personas() {
  const pics = [IMAGES.personHrHead, IMAGES.personFounder, IMAGES.personCfo]
  const P: [string, string, string[], React.ReactNode][] = [
    ['For the HR head', 'Cycles that run without chasing', ['Automatic reminders to managers', 'One view of who is late and why', 'Letters generated from approved decisions'], <Link key="a" className="pcl" href={contactHref('Performance & appraisal')}>Book an HR demo →</Link>],
    ['For the founder or MD', 'Know who is really performing', ['Check approvals from your phone', 'See performance across plants and branches', 'Reward your best people, with reasons'], <Link key="b" className="pcl" href={contactHref('Performance & appraisal')}>Get a founder walkthrough →</Link>],
    ['For the CFO', 'Pay that follows performance', ['Increment budgets set before the cycle', 'Policy rules for every rating band', 'Approved changes posted to payroll'], <Link key="c" className="pcl" href="/pricing">See the pricing logic →</Link>],
  ]
  return (
    <div className="per">
      {P.map(([k, h, l, cta], i) => (
        <div className="pc" key={k}>
          <Picture image={pics[i]} className="pc-pic" sizes="(max-width: 600px) 100vw, 400px" />
          <span className="k">{k}</span>
          <h3>{h}</h3>
          <ul>{l.map((x) => <li key={x}>{x}</li>)}</ul>
          {cta}
        </div>
      ))}
    </div>
  )
}

export function Refusals() {
  const N: [string, string][] = [
    ['Let AI set a rating', 'A named, accountable person chooses every rating. Software can show the evidence, never decide.'],
    ['Read faces, voices or emotions', 'No emotion detection, voice analysis or facial analysis. Not now, not as an add-on.'],
    ['Track keystrokes or screens', 'We measure outcomes, not activity. No passive monitoring feeds performance.'],
    ['Force a bell curve', 'You see the spread of ratings. Whether to change it is your decision.'],
    ['Sell or share your data', 'Your employee data is used to run your HR, and for nothing else.'],
    ['Ask you to open your firewall', 'Integrations connect outward. No inbound rule on your network.'],
  ]
  return (
    <div className="nos">
      {N.map(([h, p]) => (
        <div className="no" key={h}><h3><Icon name="x" size={18} />{h}</h3><p>{p}</p></div>
      ))}
    </div>
  )
}

export function SecurityCards() {
  return (
    <div className="sec">
      <div className="sc"><b>Hosted in India</b><p>Your data is stored in data centres in India, with daily encrypted backups.</p></div>
      <div className="sc"><b>Role-based access</b><p>Employees, managers and HR each see only what their role allows, checked on the server.</p></div>
      <div className="sc"><b>Full audit trail</b><p>Every rating change, approval and letter records who did it and when.</p></div>
      <div className="sc"><b>DPDP-aware</b><p>Clear notices and purpose-limited data.</p></div>
    </div>
  )
}

const TRUST: [string, string][] = [
  ['Hosted in India', 'Your data is stored in data centres in India, with daily encrypted backups.'],
  ['Each role sees only its own data', 'Employees, managers and HR each see only what their role allows, checked on the server.'],
  ['Every change is on record', 'Every rating change, approval and letter records who did it and when.'],
  ['Built with DPDP in mind', 'Clear notices and purpose-limited data.'],
  ['A person sets every rating, never AI', 'A named, accountable person chooses every rating. Software can show the evidence, never decide.'],
  ['No tracking, no selling your data', 'No keystroke, screen or emotion tracking. Your employee data runs your HR and nothing else.'],
]
export function TrustPoints() {
  return (
    <div className="trust">
      <Picture image={IMAGES.hostedInIndia} className="trust-pic" sizes="(max-width: 980px) 80vw, 420px" />
      <div className="trust-list">
        {TRUST.map(([h, p]) => (
          <details key={h}>
            <summary><Icon name="check" size={18} stroke={2.6} />{h}</summary>
            <p>{p}</p>
          </details>
        ))}
      </div>
    </div>
  )
}

/** Item 14: problem cards in one row; the detail opens on click. */
export function PainCards({ items }: { items: [string, string, string][] }) {
  return (
    <div className="plist row4">
      {items.map(([q, h, p], i) => (
        <details className="pain" key={h}>
          <summary><span className="pnum" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><span className="q">{q}</span><span className="ph">{h}</span><span className="more">Read more</span></summary>
          <p>{p}</p>
        </details>
      ))}
    </div>
  )
}

/** Client logos in a slowly moving row. The second copy only fills the loop, so it is hidden from screen readers. */
export function ClientLogos() {
  const row = (copy: boolean) => (
    <ul className="clients-row" aria-hidden={copy || undefined}>
      {CLIENT_LOGOS.map((c) => (
        <li key={c.src}><Picture image={c} decorative={copy} sizes="200px" className="client-logo" /></li>
      ))}
    </ul>
  )
  return (
    <section className="clients" aria-labelledby="clients-h">
      <p id="clients-h" className="clients-h">
        Trusted by 50+ organisations that work with <a href={SITE.parentUrl} target="_blank" rel="noopener">AllAboutHR<span className="sr-only"> (opens in a new tab)</span></a>, the team behind Alvora
      </p>
      <div className="clients-track">{row(false)}{row(true)}</div>
      <MotionPause />
    </section>
  )
}

/** Small label above a section heading. */
export const Eyebrow = ({ children }: { children: React.ReactNode }) => <p className="eyebrow">{children}</p>

/** Getting started: four steps, each taken from what the FAQ already promises. */
export function StartSteps() {
  const steps: [IconName, string, string][] = [
    ['user', 'Set up your company', 'Locations, departments, leave policies and your review calendar, set up with you.'],
    ['list', 'Bring your people in', 'We import your employee master and leave balances from Excel or your current system.'],
    ['cal', 'Run leave and attendance', 'Most teams run their first leave and attendance month within a few weeks.'],
    ['star', 'Run your first appraisal cycle', 'Planned with you around your review calendar, through to letters and payroll.'],
  ]
  return (
    <ol className="steps4">
      {steps.map(([ic, h, p], i) => (
        <li key={h}>
          <span className="sic"><Icon name={ic} size={24} /></span>
          <span className="snum">{String(i + 1).padStart(2, '0')}</span>
          <h3>{h}</h3>
          <p>{p}</p>
        </li>
      ))}
    </ol>
  )
}

/** Industries: scene pictures with no people. Each opens the contact form with a short note filled in. */
export function Industries() {
  const list: [keyof typeof INDUSTRY_IMAGES, string, string][] = [
    ['manufacturing', 'Manufacturing', 'Plants, shifts and supervisors rating on the shop floor.'],
    ['education', 'Education', 'Teaching and non-teaching staff across campuses.'],
    ['engineering', 'Engineering', 'Site teams, projects and branches.'],
    ['retail', 'Retail', 'Stores, shifts and staff who change often.'],
  ]
  return (
    <div className="inds">
      {list.map(([k, h, p]) => (
        <Link key={k} className="ind" href={contactHref(undefined, `We are in ${h.toLowerCase()} and would like to see how Alvora fits.`)}>
          <Picture image={INDUSTRY_IMAGES[k]} className="ind-pic" decorative sizes="(max-width: 600px) 82vw, 300px" />
          <span className="ind-txt"><b>{h}</b><small>{p}</small><span className="ind-go">Talk to us <span aria-hidden="true">→</span></span></span>
        </Link>
      ))}
    </div>
  )
}

/** Company size: three cards. Each opens the contact form with a matching message. */
export function TeamSizes() {
  const list: [string, string, string][] = [
    ['50–200', 'One HR person', 'Leave, attendance and a first proper appraisal cycle, without the chasing.'],
    ['200–500', 'Growing HR team', 'Several plants or branches, managers rating at scale, calibration that holds up.'],
    ['500–1,000', 'Leadership asks for proof', 'Budgets, policy by rating band and a full record from goal to salary.'],
  ]
  return (
    <div className="sizes">
      {list.map(([n, h, p]) => (
        <div className="size" key={n}>
          <b className="size-n">{n}<small> people</small></b>
          <h3>{h}</h3>
          <p>{p}</p>
          <Link className="pcl" href={contactHref(undefined, `We have ${n.replace('–', ' to ')} people and would like to see how Alvora fits.`)}>Talk to us <span aria-hidden="true">→</span></Link>
        </div>
      ))}
    </div>
  )
}

/** Why Alvora: eight short reasons, each already stated elsewhere on the site. */
export function WhyAlvora() {
  const items: [IconName, string][] = [
    ['user', 'Employee screens in English and Hindi'],
    ['pin', 'Geo-fenced attendance for each plant or branch'],
    ['phone', 'Works on low-cost Android phones'],
    ['list', 'We import your Excel as part of onboarding'],
    ['pay', 'PF, ESI, PT and TDS in the payroll add-on'],
    ['shield', 'Data stored in India, with encrypted backups'],
    ['star', 'A person sets every rating, never AI'],
    ['wa', 'Talk to us on WhatsApp, in English or Hindi'],
  ]
  return (
    <ul className="why">
      {items.map(([ic, t]) => <li key={t}><span className="wic"><Icon name={ic} size={20} /></span>{t}</li>)}
    </ul>
  )
}

/** The three newest published posts, for the home page. */
export async function LatestPosts() {
  const posts = (await livePosts()).slice(0, 3)
  if (!posts.length) return null
  return <div className="posts home-posts">{posts.map((p) => <PostCardView key={p.slug} p={toCard(p)} />)}</div>
}
