import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PortalNav, PortalShot } from '@/components/Portal'
import { Ctas, DemoBtn, Eyebrow, JsonLd, PageHead, WaBtn, breadcrumbLd } from '@/components/Sections'
import { Icon } from '@/components/Icon'
import { PORTAL_FEATURES, portalFeature } from '@/lib/portal'

// One page per portal screen: /product/goals, /evidence, /appraisal, /calibration, /payroll.
export const dynamicParams = false
export const generateStaticParams = () => PORTAL_FEATURES.map((f) => ({ feature: f.slug }))

type Props = { params: Promise<{ feature: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const f = portalFeature((await params).feature)
  if (!f) return {}
  const url = `/product/${f.slug}`
  return {
    title: `${f.title}: ${f.h1}`,
    description: f.description,
    alternates: { canonical: url },
    openGraph: { url, images: [{ url: f.shots[0].image.src, width: f.shots[0].image.width, height: f.shots[0].image.height, alt: f.shots[0].image.alt }] },
  }
}

export default async function PortalFeaturePage({ params }: Props) {
  const f = portalFeature((await params).feature)
  if (!f) notFound()
  const i = PORTAL_FEATURES.indexOf(f)
  const prev = PORTAL_FEATURES[i - 1]
  const next = PORTAL_FEATURES[i + 1]
  return (
    <>
      <JsonLd data={breadcrumbLd([['Home', '/'], ['Product', '/product'], [f.title, `/product/${f.slug}`]])} />
      <PageHead title={f.h1} lede={f.lede} crumb={[['Home', '/'], ['Product', '/product'], [f.title]]}>
        <Ctas><DemoBtn label={`See ${f.title.toLowerCase()} in a demo`} interest={f.interest} /></Ctas>
      </PageHead>

      <section className="band" aria-labelledby="screen-h">
        <div className="wrap">
          <PortalNav current={f.slug} />
          <h2 id="screen-h" className="sr-only">The {f.title.toLowerCase()} screen</h2>
          <div className="pshots">
            {f.shots.map((s, n) => <PortalShot key={s.image.src} image={s.image} caption={s.caption} preload={n === 0} />)}
          </div>
          <p className="sample">Screens from the Alvora portal, with test data.</p>
        </div>
      </section>

      <section className="band soft" aria-labelledby="see-h">
        <div className="wrap">
          <Eyebrow>{f.title}</Eyebrow>
          <h2 id="see-h">What you see on this screen</h2>
          <ol className="psee">
            {f.see.map(([h, p], n) => (
              <li key={h}><span className="pnum" aria-hidden="true">{String(n + 1).padStart(2, '0')}</span><h3>{h}</h3><p>{p}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band" aria-labelledby="gain-h">
        <div className="wrap two pgain">
          <div>
            <h2 id="gain-h">What it gives your team</h2>
            <ul className="ticks">
              {f.gains.map((g) => <li key={g}><Icon name="check" size={20} stroke={2.6} /><span>{g}</span></li>)}
            </ul>
            <Ctas><DemoBtn label="Book a 30-minute demo" interest={f.interest} /><WaBtn label="Ask on WhatsApp" text={`Hi Alvora, I would like to know more about ${f.title.toLowerCase()} in Alvora.`} /></Ctas>
          </div>
          <nav className="pnext" aria-label="Other steps in the loop">
            {prev && <Link href={`/product/${prev.slug}`}><small>Before this step</small><b><Icon name={prev.icon} size={18} />{prev.title}</b></Link>}
            {next && <Link href={`/product/${next.slug}`}><small>Next step</small><b><Icon name={next.icon} size={18} />{next.title}</b></Link>}
            <Link href="/product#loop"><small>The whole loop</small><b><Icon name="arrow" size={18} />From goal to payslip</b></Link>
          </nav>
        </div>
      </section>
    </>
  )
}
